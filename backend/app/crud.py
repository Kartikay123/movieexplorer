"""Data-access layer.

All filtering lives here (and therefore on the backend, as required) so the
routers stay thin and the query logic is unit-testable in isolation. Every
``get_*`` helper returns ORM objects which the routers serialize via Pydantic.
"""

from __future__ import annotations

from sqlalchemy import func, select
from sqlalchemy.orm import Session, selectinload

from . import models

# Allowed sort keys -> SQLAlchemy order_by expression. Keeping this as an
# explicit allow-list avoids injecting arbitrary column names from the query.
MOVIE_SORTS = {
    "title": models.Movie.title.asc(),
    "year": models.Movie.release_year.desc(),
    "rating": models.Movie.rating.desc(),
}


# --- Movies ------------------------------------------------------------------


def get_movies(
    db: Session,
    *,
    genre_id: int | None = None,
    director_id: int | None = None,
    actor_id: int | None = None,
    release_year: int | None = None,
    search: str | None = None,
    sort: str = "title",
    skip: int = 0,
    limit: int = 100,
) -> list[models.Movie]:
    """Return movies matching every supplied filter (filters are AND-combined).

    ``genre_id`` / ``actor_id`` use ``.any(...)`` which compiles to an EXISTS
    sub-query against the association table — the correct way to filter a
    many-to-many relationship without duplicate rows.
    """
    stmt = select(models.Movie).options(
        selectinload(models.Movie.genres),
        selectinload(models.Movie.director),
    )

    if genre_id is not None:
        stmt = stmt.where(models.Movie.genres.any(models.Genre.id == genre_id))
    if director_id is not None:
        stmt = stmt.where(models.Movie.director_id == director_id)
    if actor_id is not None:
        stmt = stmt.where(models.Movie.actors.any(models.Actor.id == actor_id))
    if release_year is not None:
        stmt = stmt.where(models.Movie.release_year == release_year)
    if search:
        stmt = stmt.where(models.Movie.title.ilike(f"%{search.strip()}%"))

    stmt = stmt.order_by(MOVIE_SORTS.get(sort, MOVIE_SORTS["title"]))
    stmt = stmt.offset(max(skip, 0)).limit(max(min(limit, 200), 1))
    return list(db.scalars(stmt).unique().all())


def get_movie(db: Session, movie_id: int) -> models.Movie | None:
    """Fetch a single movie with cast, genres, director and reviews eagerly loaded."""
    stmt = (
        select(models.Movie)
        .where(models.Movie.id == movie_id)
        .options(
            selectinload(models.Movie.genres),
            selectinload(models.Movie.actors),
            selectinload(models.Movie.director),
            selectinload(models.Movie.reviews),
        )
    )
    return db.scalars(stmt).unique().one_or_none()


def add_review(db: Session, movie: models.Movie, payload) -> models.Review:
    """Attach a new review to ``movie`` and refresh the movie's headline rating."""
    review = models.Review(
        author=payload.author,
        rating=payload.rating,
        comment=payload.comment,
    )
    # Append through the relationship (not db.add) so the new review is part of
    # the already-loaded ``movie.reviews`` collection — otherwise it would be
    # excluded from the average computed below. Cascade persists it on commit.
    movie.reviews.append(review)
    db.flush()  # assign review.id

    ratings = [r.rating for r in movie.reviews]
    movie.rating = round(sum(ratings) / len(ratings), 1)

    db.commit()
    db.refresh(review)
    return review


# --- Directors ---------------------------------------------------------------


def get_directors(db: Session, *, search: str | None = None) -> list[models.Director]:
    stmt = select(models.Director).options(selectinload(models.Director.movies))
    if search:
        stmt = stmt.where(models.Director.name.ilike(f"%{search.strip()}%"))
    return list(db.scalars(stmt.order_by(models.Director.name.asc())).unique().all())


def get_director(db: Session, director_id: int) -> models.Director | None:
    stmt = (
        select(models.Director)
        .where(models.Director.id == director_id)
        .options(
            selectinload(models.Director.movies).selectinload(models.Movie.genres),
            selectinload(models.Director.movies).selectinload(models.Movie.director),
        )
    )
    return db.scalars(stmt).unique().one_or_none()


# --- Actors ------------------------------------------------------------------


def get_actors(
    db: Session,
    *,
    movie_id: int | None = None,
    genre_id: int | None = None,
    search: str | None = None,
) -> list[models.Actor]:
    """Filter actors by a movie they appear in and/or a genre they've acted in."""
    stmt = select(models.Actor).options(selectinload(models.Actor.movies))

    if movie_id is not None:
        stmt = stmt.where(models.Actor.movies.any(models.Movie.id == movie_id))
    if genre_id is not None:
        # An actor "acted in" a genre if any of their movies has that genre.
        stmt = stmt.where(
            models.Actor.movies.any(models.Movie.genres.any(models.Genre.id == genre_id))
        )
    if search:
        stmt = stmt.where(models.Actor.name.ilike(f"%{search.strip()}%"))

    return list(db.scalars(stmt.order_by(models.Actor.name.asc())).unique().all())


def get_actor(db: Session, actor_id: int) -> models.Actor | None:
    stmt = (
        select(models.Actor)
        .where(models.Actor.id == actor_id)
        .options(
            selectinload(models.Actor.movies).selectinload(models.Movie.genres),
            selectinload(models.Actor.movies).selectinload(models.Movie.director),
        )
    )
    return db.scalars(stmt).unique().one_or_none()


def derive_actor_genres(actor: models.Actor) -> list[models.Genre]:
    """Union of genres across all of an actor's movies, de-duplicated by id."""
    seen: dict[int, models.Genre] = {}
    for movie in actor.movies:
        for genre in movie.genres:
            seen.setdefault(genre.id, genre)
    return sorted(seen.values(), key=lambda g: g.name)


# --- Genres ------------------------------------------------------------------


def get_genres(db: Session) -> list[models.Genre]:
    return list(db.scalars(select(models.Genre).order_by(models.Genre.name.asc())).all())


def get_genre(db: Session, genre_id: int) -> models.Genre | None:
    return db.get(models.Genre, genre_id)


def count_movies(db: Session) -> int:
    return db.scalar(select(func.count()).select_from(models.Movie)) or 0

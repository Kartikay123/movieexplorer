"""SQLAlchemy ORM models and the relationships between them.

Relationship summary (as required by the assignment):
  * Movie  <->  Genre   : many-to-many (a movie has many genres; a genre many movies)
  * Movie  <->  Actor   : many-to-many (a movie has many actors; an actor many movies)
  * Movie   ->  Director : many-to-one  (a movie has exactly one director)
  * Movie   ->  Review   : one-to-many  (a movie has many reviews — mock ratings)
"""

from __future__ import annotations

from sqlalchemy import Column, ForeignKey, Integer, String, Table, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .database import Base

# --- Association tables for the many-to-many relationships -------------------

movie_genre = Table(
    "movie_genre",
    Base.metadata,
    Column("movie_id", ForeignKey("movies.id", ondelete="CASCADE"), primary_key=True),
    Column("genre_id", ForeignKey("genres.id", ondelete="CASCADE"), primary_key=True),
)

movie_actor = Table(
    "movie_actor",
    Base.metadata,
    Column("movie_id", ForeignKey("movies.id", ondelete="CASCADE"), primary_key=True),
    Column("actor_id", ForeignKey("actors.id", ondelete="CASCADE"), primary_key=True),
)


# --- Entities ----------------------------------------------------------------


class Genre(Base):
    __tablename__ = "genres"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(80), unique=True, nullable=False, index=True)

    movies: Mapped[list[Movie]] = relationship(
        secondary=movie_genre, back_populates="genres"
    )


class Director(Base):
    __tablename__ = "directors"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(160), nullable=False, index=True)
    bio: Mapped[str] = mapped_column(Text, default="")
    birth_year: Mapped[int | None] = mapped_column(Integer, nullable=True)
    nationality: Mapped[str | None] = mapped_column(String(80), nullable=True)

    # One director directs many movies.
    movies: Mapped[list[Movie]] = relationship(back_populates="director")


class Actor(Base):
    __tablename__ = "actors"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(160), nullable=False, index=True)
    bio: Mapped[str] = mapped_column(Text, default="")
    birth_year: Mapped[int | None] = mapped_column(Integer, nullable=True)
    nationality: Mapped[str | None] = mapped_column(String(80), nullable=True)

    movies: Mapped[list[Movie]] = relationship(
        secondary=movie_actor, back_populates="actors"
    )


class Movie(Base):
    __tablename__ = "movies"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(240), nullable=False, index=True)
    release_year: Mapped[int] = mapped_column(Integer, nullable=False, index=True)
    synopsis: Mapped[str] = mapped_column(Text, default="")
    # ``rating`` is the headline (mock) score on a 0–10 scale.
    rating: Mapped[float] = mapped_column(default=0.0)
    runtime: Mapped[int | None] = mapped_column(Integer, nullable=True)
    # Optional URL to a poster image; the frontend falls back to a generated
    # placeholder when this is null or the image fails to load.
    poster_url: Mapped[str | None] = mapped_column(String(512), nullable=True)

    director_id: Mapped[int | None] = mapped_column(
        ForeignKey("directors.id", ondelete="SET NULL"), nullable=True, index=True
    )
    director: Mapped[Director | None] = relationship(back_populates="movies")

    genres: Mapped[list[Genre]] = relationship(
        secondary=movie_genre, back_populates="movies"
    )
    actors: Mapped[list[Actor]] = relationship(
        secondary=movie_actor, back_populates="movies"
    )
    reviews: Mapped[list[Review]] = relationship(
        back_populates="movie", cascade="all, delete-orphan"
    )


class Review(Base):
    """A mock rating/review attached to a movie (no user accounts required)."""

    __tablename__ = "reviews"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    movie_id: Mapped[int] = mapped_column(
        ForeignKey("movies.id", ondelete="CASCADE"), nullable=False, index=True
    )
    author: Mapped[str] = mapped_column(String(80), nullable=False)
    rating: Mapped[float] = mapped_column(nullable=False)  # 0–10 scale
    comment: Mapped[str] = mapped_column(Text, default="")

    movie: Mapped[Movie] = relationship(back_populates="reviews")

"""Pydantic schemas — the request/response contract exposed via OpenAPI.

Schemas are deliberately split into light "summary" shapes (used when an entity
is embedded inside another, e.g. a movie's director) and richer "detail" shapes
(used for a resource's own endpoint). This keeps payloads small and avoids
infinite nesting between the many-to-many relationships.
"""

from __future__ import annotations

from pydantic import BaseModel, ConfigDict, Field

# ``from_attributes`` lets Pydantic read straight off SQLAlchemy ORM objects.
_ORM = ConfigDict(from_attributes=True)


# --- Genres ------------------------------------------------------------------


class Genre(BaseModel):
    model_config = _ORM
    id: int
    name: str


# --- Lightweight summaries (embedded inside other resources) -----------------


class PersonSummary(BaseModel):
    """Minimal actor/director shape used when nested inside a movie."""

    model_config = _ORM
    id: int
    name: str


class MovieListItem(BaseModel):
    """A movie as it appears in lists and when embedded in a person profile."""

    model_config = _ORM
    id: int
    title: str
    release_year: int
    rating: float
    runtime: int | None = None
    synopsis: str = ""
    poster_url: str | None = None
    genres: list[Genre] = []
    director: PersonSummary | None = None


# --- Reviews -----------------------------------------------------------------


class Review(BaseModel):
    model_config = _ORM
    id: int
    author: str
    rating: float
    comment: str = ""


class ReviewCreate(BaseModel):
    """Payload for adding a review to a movie."""

    author: str = Field(..., min_length=1, max_length=80, examples=["Jane Critic"])
    rating: float = Field(..., ge=0, le=10, examples=[8.5])
    comment: str = Field("", max_length=1000, examples=["A modern classic."])


# --- Detail responses --------------------------------------------------------


class MovieDetail(MovieListItem):
    """Full movie payload including cast and reviews."""

    actors: list[PersonSummary] = []
    reviews: list[Review] = []


class DirectorListItem(BaseModel):
    model_config = _ORM
    id: int
    name: str
    birth_year: int | None = None
    nationality: str | None = None
    movie_count: int = 0


class DirectorDetail(BaseModel):
    model_config = _ORM
    id: int
    name: str
    bio: str = ""
    birth_year: int | None = None
    nationality: str | None = None
    movies: list[MovieListItem] = []


class ActorListItem(BaseModel):
    model_config = _ORM
    id: int
    name: str
    birth_year: int | None = None
    nationality: str | None = None
    movie_count: int = 0


class ActorDetail(BaseModel):
    model_config = _ORM
    id: int
    name: str
    bio: str = ""
    birth_year: int | None = None
    nationality: str | None = None
    movies: list[MovieListItem] = []
    # Genres are derived from the union of genres across the actor's movies.
    genres: list[Genre] = []

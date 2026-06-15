"""Movie endpoints — listing with backend filtering, detail, and reviews."""

from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from .. import crud, schemas
from ..database import get_db

router = APIRouter(prefix="/movies", tags=["movies"])


@router.get("", response_model=list[schemas.MovieListItem])
def list_movies(
    db: Session = Depends(get_db),
    genre_id: int | None = Query(None, description="Filter by a genre id"),
    director_id: int | None = Query(None, description="Filter by a director id"),
    actor_id: int | None = Query(None, description="Filter by an actor id"),
    release_year: int | None = Query(None, ge=1888, description="Filter by exact release year"),
    search: str | None = Query(None, description="Case-insensitive title search"),
    sort: str = Query("title", pattern="^(title|year|rating)$", description="Sort key"),
    skip: int = Query(0, ge=0, description="Pagination offset"),
    limit: int = Query(100, ge=1, le=200, description="Max results to return"),
):
    """Return movies matching the supplied filters.

    All filters are applied on the backend and combined with AND. An unknown or
    non-matching filter simply yields an empty list rather than an error.
    """
    return crud.get_movies(
        db,
        genre_id=genre_id,
        director_id=director_id,
        actor_id=actor_id,
        release_year=release_year,
        search=search,
        sort=sort,
        skip=skip,
        limit=limit,
    )


@router.get("/{movie_id}", response_model=schemas.MovieDetail)
def get_movie(movie_id: int, db: Session = Depends(get_db)):
    """Return a single movie with its cast, director, genres and reviews."""
    movie = crud.get_movie(db, movie_id)
    if movie is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Movie not found")
    return movie


@router.post(
    "/{movie_id}/reviews",
    response_model=schemas.Review,
    status_code=status.HTTP_201_CREATED,
)
def create_review(
    movie_id: int,
    payload: schemas.ReviewCreate,
    db: Session = Depends(get_db),
):
    """Add a review to a movie and recompute its headline rating."""
    movie = crud.get_movie(db, movie_id)
    if movie is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Movie not found")
    return crud.add_review(db, movie, payload)

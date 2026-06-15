"""Actor endpoints — listing with filtering and a profile detail view."""

from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from .. import crud, schemas
from ..database import get_db

router = APIRouter(prefix="/actors", tags=["actors"])


@router.get("", response_model=list[schemas.ActorListItem])
def list_actors(
    db: Session = Depends(get_db),
    movie_id: int | None = Query(None, description="Only actors appearing in this movie"),
    genre_id: int | None = Query(None, description="Only actors who acted in this genre"),
    search: str | None = Query(None, description="Case-insensitive name search"),
):
    """List actors, optionally filtered by a movie and/or a genre (backend side)."""
    actors = crud.get_actors(db, movie_id=movie_id, genre_id=genre_id, search=search)
    # ``movie_count`` is a derived field, so build the response items explicitly.
    return [
        schemas.ActorListItem(
            id=a.id,
            name=a.name,
            birth_year=a.birth_year,
            nationality=a.nationality,
            movie_count=len(a.movies),
        )
        for a in actors
    ]


@router.get("/{actor_id}", response_model=schemas.ActorDetail)
def get_actor(actor_id: int, db: Session = Depends(get_db)):
    """Return an actor profile with the movies they've appeared in and their genres."""
    actor = crud.get_actor(db, actor_id)
    if actor is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Actor not found")
    return {
        "id": actor.id,
        "name": actor.name,
        "bio": actor.bio,
        "birth_year": actor.birth_year,
        "nationality": actor.nationality,
        "movies": actor.movies,
        "genres": crud.derive_actor_genres(actor),
    }

"""Genre endpoints — used to populate filter controls on the frontend."""

from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from .. import crud, schemas
from ..database import get_db

router = APIRouter(prefix="/genres", tags=["genres"])


@router.get("", response_model=list[schemas.Genre])
def list_genres(db: Session = Depends(get_db)):
    """Return all genres, alphabetically sorted."""
    return crud.get_genres(db)


@router.get("/{genre_id}", response_model=schemas.Genre)
def get_genre(genre_id: int, db: Session = Depends(get_db)):
    """Return a single genre by id."""
    genre = crud.get_genre(db, genre_id)
    if genre is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Genre not found")
    return genre

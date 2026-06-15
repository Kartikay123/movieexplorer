"""Director endpoints — listing with search and a profile detail view."""

from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from .. import crud, schemas
from ..database import get_db

router = APIRouter(prefix="/directors", tags=["directors"])


@router.get("", response_model=list[schemas.DirectorListItem])
def list_directors(
    db: Session = Depends(get_db),
    search: str | None = Query(None, description="Case-insensitive name search"),
):
    """List directors with a count of the movies they've directed."""
    directors = crud.get_directors(db, search=search)
    return [
        schemas.DirectorListItem(
            id=d.id,
            name=d.name,
            birth_year=d.birth_year,
            nationality=d.nationality,
            movie_count=len(d.movies),
        )
        for d in directors
    ]


@router.get("/{director_id}", response_model=schemas.DirectorDetail)
def get_director(director_id: int, db: Session = Depends(get_db)):
    """Return a director profile with the movies they've directed."""
    director = crud.get_director(db, director_id)
    if director is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Director not found")
    return director

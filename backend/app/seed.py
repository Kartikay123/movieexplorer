"""Idempotent database seeding.

``seed_database`` populates an empty database with the sample dataset in
:mod:`app.data`. It is a no-op if movies already exist, so it is safe to call
on every application start.
"""

from __future__ import annotations

from sqlalchemy.orm import Session

from . import data, models
from .database import Base, SessionLocal, engine


def seed_database(db: Session | None = None) -> bool:
    """Create tables and load sample data. Returns ``True`` if data was seeded."""
    Base.metadata.create_all(bind=engine)

    own_session = db is None
    db = db or SessionLocal()
    try:
        # Idempotency guard: never double-seed an already-populated database.
        if db.query(models.Movie).first() is not None:
            return False

        genres = {name: models.Genre(name=name) for name in data.GENRES}
        directors = {d["name"]: models.Director(**d) for d in data.DIRECTORS}
        actors = {
            a["name"]: models.Actor(**a) for a in (*data.ACTORS, *data.EXTRA_ACTORS)
        }

        db.add_all([*genres.values(), *directors.values(), *actors.values()])
        db.flush()  # assign primary keys before wiring relationships

        for m in data.MOVIES:
            movie = models.Movie(
                title=m["title"],
                release_year=m["release_year"],
                rating=m["rating"],
                runtime=m.get("runtime"),
                synopsis=m.get("synopsis", ""),
                poster_url=data.POSTERS.get(m["title"]),
                director=directors.get(m["director"]),
                genres=[genres[name] for name in m.get("genres", [])],
                actors=[actors[name] for name in m.get("actors", [])],
            )
            movie.reviews = [models.Review(**r) for r in m.get("reviews", [])]
            db.add(movie)

        db.commit()
        return True
    finally:
        if own_session:
            db.close()


if __name__ == "__main__":  # pragma: no cover - manual convenience entrypoint
    seeded = seed_database()
    print("Database seeded." if seeded else "Database already contained data; skipped.")

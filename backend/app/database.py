"""Database engine, session factory, and declarative base.

Uses SQLite by default so the project is zero-config and fully self-contained
(an evaluator can clone and run without provisioning a database server). The
connection string is overridable via the ``DATABASE_URL`` environment variable,
so swapping in PostgreSQL/MySQL only requires changing that value.
"""

from __future__ import annotations

import os
from collections.abc import Generator

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

# Default to a file-based SQLite DB stored next to the app package.
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./movies.db")

# ``check_same_thread`` only applies to SQLite; it allows the connection to be
# shared across FastAPI's threadpool. The guard keeps the kwarg out of the way
# for other backends (e.g. Postgres) where it is invalid.
connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}

engine = create_engine(DATABASE_URL, connect_args=connect_args)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


class Base(DeclarativeBase):
    """Declarative base shared by all ORM models."""


def get_db() -> Generator[Session, None, None]:
    """FastAPI dependency that yields a scoped DB session and always closes it."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

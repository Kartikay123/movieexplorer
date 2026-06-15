"""Pytest fixtures: an isolated in-memory database and a configured TestClient.

Each test run gets a fresh in-memory SQLite database seeded with the sample
dataset, so tests are deterministic and never touch the real ``movies.db``.
"""

from __future__ import annotations

import pytest
from app.database import Base, get_db
from app.main import app
from app.seed import seed_database
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool


@pytest.fixture()
def db_session():
    """Provide a session bound to a shared in-memory SQLite database."""
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        # StaticPool keeps a single connection so the in-memory DB persists
        # across the seeding session and the request-handling session.
        poolclass=StaticPool,
    )
    TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    Base.metadata.create_all(bind=engine)

    session = TestingSessionLocal()
    seed_database(session)
    try:
        yield TestingSessionLocal
    finally:
        session.close()
        Base.metadata.drop_all(bind=engine)


@pytest.fixture()
def client(db_session):
    """A TestClient whose ``get_db`` dependency uses the test database."""

    def override_get_db():
        db = db_session()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_get_db
    # Note: TestClient is intentionally NOT used as a context manager here so the
    # app's startup lifespan (which seeds the real file DB) does not run — the
    # test database is seeded explicitly by the ``db_session`` fixture instead.
    test_client = TestClient(app)
    yield test_client
    app.dependency_overrides.clear()

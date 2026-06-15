"""FastAPI application entrypoint.

Wires together the routers under the ``/api`` prefix, configures CORS for the
Vite dev server, and seeds the database on startup. Interactive API docs
(Swagger UI / OpenAPI) are served at ``/docs`` and ``/redoc``.
"""

from __future__ import annotations

import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routers import actors, directors, genres, movies
from .seed import seed_database


@asynccontextmanager
async def lifespan(_app: FastAPI):
    """Create tables and seed sample data before the app starts serving."""
    seed_database()
    yield


app = FastAPI(
    title="Movie Explorer API",
    description=(
        "Backend for the Movie Explorer Platform. Browse and filter movies, "
        "actors, directors and genres. All filtering is performed server-side."
    ),
    version="1.0.0",
    lifespan=lifespan,
)

# Allow the frontend (Vite dev server / containerised nginx) to call the API.
# Origins are configurable via CORS_ORIGINS (comma-separated); defaults cover
# local development.
_default_origins = "http://localhost:5173,http://localhost:3000,http://127.0.0.1:5173"
allow_origins = [o.strip() for o in os.getenv("CORS_ORIGINS", _default_origins).split(",")]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allow_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

API_PREFIX = "/api"
app.include_router(movies.router, prefix=API_PREFIX)
app.include_router(actors.router, prefix=API_PREFIX)
app.include_router(directors.router, prefix=API_PREFIX)
app.include_router(genres.router, prefix=API_PREFIX)


@app.get("/api/health", tags=["meta"])
def health() -> dict[str, str]:
    """Lightweight liveness probe used by Docker/health checks."""
    return {"status": "ok"}


@app.get("/", tags=["meta"])
def root() -> dict[str, str]:
    """Root endpoint pointing callers at the interactive documentation."""
    return {"message": "Movie Explorer API. See /docs for interactive documentation."}

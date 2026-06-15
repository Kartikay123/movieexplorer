"""Tests for actor endpoints — filtering by movie/genre and profile detail."""

from __future__ import annotations


def _name_to_id(client, path):
    return {item["name"]: item["id"] for item in client.get(path).json()}


def test_list_actors_includes_movie_count(client):
    actors = client.get("/api/actors").json()
    leo = next(a for a in actors if a["name"] == "Leonardo DiCaprio")
    assert leo["movie_count"] == 4


def test_filter_actors_by_movie(client):
    movies = {m["title"]: m["id"] for m in client.get("/api/movies").json()}
    resp = client.get("/api/actors", params={"movie_id": movies["Inception"]})
    names = {a["name"] for a in resp.json()}
    assert names == {"Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page", "Tom Hardy"}


def test_filter_actors_by_genre(client):
    genres = _name_to_id(client, "/api/genres")
    resp = client.get("/api/actors", params={"genre_id": genres["Animation"]})
    # Only Spirited Away is Animation, and it has no credited live actors.
    assert resp.json() == []


def test_actor_search(client):
    resp = client.get("/api/actors", params={"search": "chalamet"})
    assert {a["name"] for a in resp.json()} == {"Timothee Chalamet"}


def test_actor_detail_lists_their_movies_and_genres(client):
    actors = _name_to_id(client, "/api/actors")
    resp = client.get(f"/api/actors/{actors['Timothee Chalamet']}")
    assert resp.status_code == 200
    detail = resp.json()
    assert {m["title"] for m in detail["movies"]} == {"Dune", "Little Women", "Lady Bird"}
    # Genres are derived from the union across the actor's movies.
    assert "Sci-Fi" in {g["name"] for g in detail["genres"]}


def test_actor_detail_404(client):
    assert client.get("/api/actors/999999").status_code == 404

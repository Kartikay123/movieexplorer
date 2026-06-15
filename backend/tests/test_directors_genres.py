"""Tests for director and genre endpoints."""

from __future__ import annotations


def test_list_directors_with_movie_counts(client):
    directors = client.get("/api/directors").json()
    nolan = next(d for d in directors if d["name"] == "Christopher Nolan")
    assert nolan["movie_count"] == 4


def test_director_search(client):
    resp = client.get("/api/directors", params={"search": "bong"})
    assert {d["name"] for d in resp.json()} == {"Bong Joon-ho"}


def test_director_detail_lists_movies(client):
    directors = {d["name"]: d["id"] for d in client.get("/api/directors").json()}
    resp = client.get(f"/api/directors/{directors['Greta Gerwig']}")
    assert resp.status_code == 200
    assert {m["title"] for m in resp.json()["movies"]} == {"Little Women", "Lady Bird"}


def test_director_detail_404(client):
    assert client.get("/api/directors/999999").status_code == 404


def test_list_genres_is_sorted(client):
    genres = [g["name"] for g in client.get("/api/genres").json()]
    assert genres == sorted(genres)
    assert "Sci-Fi" in genres


def test_genre_detail_404(client):
    assert client.get("/api/genres/999999").status_code == 404


def test_health_endpoint(client):
    assert client.get("/api/health").json() == {"status": "ok"}

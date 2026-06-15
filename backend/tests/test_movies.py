"""Tests for the movie endpoints, focusing on backend filtering and edge cases."""

from __future__ import annotations


def _ids(items):
    return {item["id"] for item in items}


def _titles(items):
    return {item["title"] for item in items}


def test_list_movies_returns_seeded_data(client):
    resp = client.get("/api/movies")
    assert resp.status_code == 200
    movies = resp.json()
    assert len(movies) == 14  # matches the seed dataset
    # List items expose the key details required by the UI.
    sample = movies[0]
    assert {"id", "title", "release_year", "rating", "genres", "director"} <= sample.keys()


def test_movies_expose_poster_urls(client):
    movies = client.get("/api/movies").json()
    # Every seeded movie has a real poster URL served over https.
    assert all(m["poster_url"] and m["poster_url"].startswith("https://") for m in movies)


def test_search_is_case_insensitive(client):
    resp = client.get("/api/movies", params={"search": "DARK"})
    assert resp.status_code == 200
    assert _titles(resp.json()) == {"The Dark Knight"}


def test_filter_by_release_year(client):
    resp = client.get("/api/movies", params={"release_year": 2019})
    titles = _titles(resp.json())
    assert titles == {"Once Upon a Time in Hollywood", "Parasite", "Little Women"}


def test_filter_by_genre(client):
    # Resolve the Sci-Fi genre id, then filter movies by it.
    genres = {g["name"]: g["id"] for g in client.get("/api/genres").json()}
    resp = client.get("/api/movies", params={"genre_id": genres["Sci-Fi"]})
    titles = _titles(resp.json())
    assert titles == {"Inception", "Interstellar", "Dune", "Blade Runner 2049"}


def test_filter_by_director(client):
    directors = {d["name"]: d["id"] for d in client.get("/api/directors").json()}
    resp = client.get("/api/movies", params={"director_id": directors["Christopher Nolan"]})
    titles = _titles(resp.json())
    assert titles == {"Inception", "Interstellar", "The Dark Knight", "Oppenheimer"}


def test_filter_by_actor(client):
    actors = {a["name"]: a["id"] for a in client.get("/api/actors").json()}
    resp = client.get("/api/movies", params={"actor_id": actors["Leonardo DiCaprio"]})
    titles = _titles(resp.json())
    assert titles == {
        "Inception",
        "Django Unchained",
        "Once Upon a Time in Hollywood",
        "The Wolf of Wall Street",
    }


def test_combined_filters_are_anded(client):
    genres = {g["name"]: g["id"] for g in client.get("/api/genres").json()}
    directors = {d["name"]: d["id"] for d in client.get("/api/directors").json()}
    resp = client.get(
        "/api/movies",
        params={"director_id": directors["Christopher Nolan"], "genre_id": genres["War"]},
    )
    # Only Oppenheimer is both a Nolan film and a War movie.
    assert _titles(resp.json()) == {"Oppenheimer"}


def test_sort_by_rating_desc(client):
    movies = client.get("/api/movies", params={"sort": "rating"}).json()
    ratings = [m["rating"] for m in movies]
    assert ratings == sorted(ratings, reverse=True)


def test_invalid_filter_returns_empty_list_not_error(client):
    # A non-existent genre id is a valid request that simply matches nothing.
    resp = client.get("/api/movies", params={"genre_id": 999999})
    assert resp.status_code == 200
    assert resp.json() == []


def test_invalid_sort_key_is_rejected(client):
    resp = client.get("/api/movies", params={"sort": "bogus"})
    assert resp.status_code == 422  # validated by the route's regex pattern


def test_movie_detail_includes_cast_and_reviews(client):
    movies = client.get("/api/movies", params={"search": "Inception"}).json()
    movie_id = movies[0]["id"]
    detail = client.get(f"/api/movies/{movie_id}").json()
    assert detail["title"] == "Inception"
    assert {"actors", "reviews", "synopsis"} <= detail.keys()
    assert len(detail["actors"]) == 4
    assert len(detail["reviews"]) == 2


def test_movie_detail_404_for_missing(client):
    resp = client.get("/api/movies/999999")
    assert resp.status_code == 404
    assert resp.json()["detail"] == "Movie not found"


def test_add_review_updates_average_rating(client):
    movies = client.get("/api/movies", params={"search": "Dune"}).json()
    movie_id = movies[0]["id"]
    before = client.get(f"/api/movies/{movie_id}").json()

    resp = client.post(
        f"/api/movies/{movie_id}/reviews",
        json={"author": "Test Critic", "rating": 10, "comment": "Spice flows."},
    )
    assert resp.status_code == 201

    detail = client.get(f"/api/movies/{movie_id}").json()
    assert any(r["author"] == "Test Critic" for r in detail["reviews"])
    assert len(detail["reviews"]) == len(before["reviews"]) + 1
    # The headline rating must be the average of ALL reviews, including the new
    # one — this guards against the new review being omitted from the average.
    ratings = [r["rating"] for r in detail["reviews"]]
    assert detail["rating"] == round(sum(ratings) / len(ratings), 1)
    assert detail["rating"] > before["rating"]  # a 10/10 review raised it


def test_add_review_rejects_out_of_range_rating(client):
    movies = client.get("/api/movies", params={"search": "Dune"}).json()
    movie_id = movies[0]["id"]
    resp = client.post(
        f"/api/movies/{movie_id}/reviews",
        json={"author": "X", "rating": 99, "comment": "too high"},
    )
    assert resp.status_code == 422

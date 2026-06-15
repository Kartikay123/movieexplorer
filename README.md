# Movie Explorer

A full-stack app for browsing movies and the people and genres behind them. You can
search and filter the catalogue, open a movie to see its cast, director, genres and
reviews, and jump to an actor's or director's page to see everything they worked on.
There's also a "watch later" list that's kept in the browser.

The backend is FastAPI + SQLAlchemy on SQLite, the frontend is React + TypeScript built
with Vite, and the styling uses Tailwind and Bootstrap. It all runs with Docker.

There's no login or user accounts — the brief said they weren't needed.

## Running it with Docker

You only need Docker (with Compose v2). From the project root:

```bash
docker compose up --build
```

That builds both images and starts them. Linting and the unit tests run during the build,
so if either fails the build fails too. Once it's up:

- Frontend: http://localhost:8080
- API: http://localhost:8000/api
- API docs (Swagger): http://localhost:8000/docs

nginx serves the built frontend and proxies `/api` through to the backend, so the UI only
ever talks to one origin. Stop it with Ctrl-C and `docker compose down`.

If you already have something on port 8000 or 8080, change the mapping in
`docker-compose.yml`.

## Running it locally

Useful while developing. You'll want two terminals.

Backend:

```bash
cd backend
python -m venv .venv && source .venv/bin/activate    # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

The SQLite database is created and seeded the first time it starts, so there's nothing
else to set up. Docs are at http://localhost:8000/docs.

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The Vite dev server proxies `/api` to the backend on port 8000,
so just make sure the backend is running.

## Tests and linting

Both are part of the build, but you can run them on their own.

Backend, from `backend/`:

```bash
ruff check .
pytest
```

Frontend, from `frontend/`:

```bash
npm run lint
npm test
npm run build      # runs lint + tests + type-check, then bundles
```

## The API

Everything lives under `/api`, and `/docs` has the full interactive reference. The endpoints:

- `GET /api/movies` — list and filter movies. Params: `genre_id`, `director_id`, `actor_id`,
  `release_year`, `search`, `sort` (`title` / `year` / `rating`), and `skip` / `limit`.
- `GET /api/movies/{id}` — one movie with its cast, director, genres and reviews.
- `POST /api/movies/{id}/reviews` — add a review (`author`, `rating` 0–10, `comment`).
- `GET /api/actors` and `GET /api/actors/{id}` — actors, filterable by `movie_id`, `genre_id`
  or `search`.
- `GET /api/directors` and `GET /api/directors/{id}` — filterable by `search`.
- `GET /api/genres` and `GET /api/genres/{id}`.

All of the filtering happens in the database query. The frontend only builds the query
string and renders whatever comes back — it never filters the list itself. A few examples:

```bash
curl "http://localhost:8000/api/movies?genre_id=10&sort=rating"   # sci-fi, highest rated first
curl "http://localhost:8000/api/movies?search=dark"               # title search
curl "http://localhost:8000/api/movies?director_id=1&genre_id=12" # Nolan AND a war film
curl "http://localhost:8000/api/actors?movie_id=1"                # cast of a movie
```

## How the data fits together

Movies are at the centre:

- a movie has many genres and many actors (many-to-many in both cases) and one director
- a movie has a list of reviews
- an actor or director has many movies

The actor page also lists the genres they've worked in. That isn't stored anywhere — it's
just the set of genres across their movies, worked out on the backend.

The database is seeded with 14 films and the people behind them. The data overlaps on
purpose so the filters actually show something — DiCaprio appears in four films, Nolan
directs four, Timothée Chalamet links three. The ratings and reviews are made up.

## Project layout

```
backend/
  app/
    main.py            app setup, routes, CORS, seeding on startup
    models.py          SQLAlchemy models and their relationships
    schemas.py         Pydantic request/response models
    crud.py            the queries, including all the filtering
    data.py, seed.py   sample data and the (idempotent) seeder
    routers/           one file per resource
  tests/               pytest
frontend/
  src/
    api/               small typed fetch client
    hooks/             data fetching, watch-later, debounce
    components/        cards, filter bar, navbar, posters, etc.
    pages/             movies, movie detail, actor, director, people, watch later
  nginx.conf           serves the SPA and proxies /api
docker-compose.yml
```

## Notes and decisions

- I used SQLite to keep setup to nothing — clone and run. If you'd rather use Postgres,
  set `DATABASE_URL` and nothing else has to change.
- Posters are the real theatrical posters from Wikipedia. If one is missing or doesn't
  load, the card falls back to a generated colour block so you never see a broken image.
- Edge cases are handled rather than crashing: an empty result set shows a message, an
  unknown filter value just returns nothing, missing ids return 404, bad query params
  return 422, and if the API can't be reached the UI shows an error with a retry button.
- The watch-later list is stored in localStorage, so it survives refreshes without any
  accounts.
- The active filters are kept in the URL, so a filtered view can be bookmarked or shared.

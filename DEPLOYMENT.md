# Deploying

The repo is a monorepo, and the two folders deploy independently:

- `frontend/` → Vercel (static site)
- `backend/` → a host that runs a real server process: Render, Railway or Fly.io

You *can* run the backend on Vercel too, but it's a poor fit — Vercel's Python is
serverless, so there's no long-running process, cold starts hurt, and the filesystem is
read-only/ephemeral, which means the SQLite database (and any reviews you add) won't
persist. Use one of the container hosts below instead; they build straight from
`backend/Dockerfile`.

Two settings connect the pieces, and both are already environment-driven:

- the frontend reads `VITE_API_URL` for the API base (falls back to `/api`)
- the backend reads `CORS_ORIGINS` for the allowed browser origins

## Order of operations

1. Deploy the backend and note its URL (e.g. `https://movie-explorer-api.onrender.com`).
2. Deploy the frontend with `VITE_API_URL` pointing at that URL + `/api`.
3. Set the backend's `CORS_ORIGINS` to the frontend URL and redeploy the backend.

(Step 3 is separate because you don't know the frontend URL until step 2.)

## Backend on Render

1. New → Web Service → connect this repo.
2. Root Directory: `backend`. Runtime: Docker (it'll use `backend/Dockerfile`).
3. Environment variable: `CORS_ORIGINS = https://your-frontend.vercel.app`
   (you can add more than one, comma-separated — handy for Vercel preview URLs).
4. Health check path: `/api/health`.

Render injects `PORT` and the container already binds to it. Railway and Fly.io work the
same way — point them at `backend/` and they'll pick up the Dockerfile (`PORT` falls back
to 8000 if a platform doesn't set it).

Note: on free tiers the disk is ephemeral, so the SQLite DB resets (and re-seeds) on every
deploy/restart. That's fine for a demo. For durable data, attach a persistent disk where
`movies.db` lives, or set `DATABASE_URL` to a managed Postgres — no code changes needed.

## Frontend on Vercel

1. New Project → import this repo.
2. Root Directory: `frontend` (Vercel detects Vite automatically).
3. Environment variable: `VITE_API_URL = https://your-backend-host/api`

   Vite bakes env vars in at build time, so if you change this you have to redeploy.
4. Deploy.

`vercel.json` already handles SPA routing, so deep links like `/movies/1` work on refresh.

The default build command (`npm run build`) also runs the linter and tests, so a deploy
fails if those fail. If you'd rather keep deploys fast and leave testing to CI, override
the build command in Vercel to `vite build`.

/**
 * Typed API client.
 *
 * A single thin wrapper around `fetch` that builds query strings, parses JSON,
 * and surfaces a consistent {@link ApiError} for non-2xx responses so the UI
 * can render meaningful error states. All filtering parameters are forwarded
 * to the backend — the frontend never filters data itself.
 */

import type {
  ActorDetail,
  ActorListItem,
  DirectorDetail,
  DirectorListItem,
  Genre,
  MovieDetail,
  MovieFilters,
  MovieListItem,
  Review,
  ReviewCreate,
} from '../types'

// Defaults to the relative "/api" path, which the Vite dev-server proxy and the
// production nginx config both forward to the backend.
const BASE_URL = import.meta.env.VITE_API_URL ?? '/api'

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

type QueryValue = string | number | undefined | null

function buildQuery(params: Record<string, QueryValue>): string {
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    // Omit empty filters so the backend receives only meaningful parameters.
    if (value !== undefined && value !== null && value !== '') {
      search.append(key, String(value))
    }
  }
  const qs = search.toString()
  return qs ? `?${qs}` : ''
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...init,
    })
  } catch {
    // Network-level failure (backend down, CORS, offline, ...).
    throw new ApiError('Unable to reach the server. Is the backend running?', 0)
  }

  if (!response.ok) {
    let detail = `Request failed with status ${response.status}`
    try {
      const body = await response.json()
      if (body?.detail) detail = typeof body.detail === 'string' ? body.detail : detail
    } catch {
      /* response had no JSON body; keep the default message */
    }
    throw new ApiError(detail, response.status)
  }

  return response.json() as Promise<T>
}

export const api = {
  getMovies: (filters: MovieFilters = {}) =>
    request<MovieListItem[]>(`/movies${buildQuery({ ...filters })}`),

  getMovie: (id: number) => request<MovieDetail>(`/movies/${id}`),

  addReview: (movieId: number, payload: ReviewCreate) =>
    request<Review>(`/movies/${movieId}/reviews`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getGenres: () => request<Genre[]>('/genres'),

  getDirectors: (search?: string) =>
    request<DirectorListItem[]>(`/directors${buildQuery({ search })}`),

  getDirector: (id: number) => request<DirectorDetail>(`/directors/${id}`),

  getActors: (params: { movie_id?: number; genre_id?: number; search?: string } = {}) =>
    request<ActorListItem[]>(`/actors${buildQuery({ ...params })}`),

  getActor: (id: number) => request<ActorDetail>(`/actors/${id}`),
}

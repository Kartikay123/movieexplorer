/**
 * Movies browse page — the app's home screen.
 *
 * Structured filters (genre/director/actor/year/sort) live in the URL so they
 * are shareable and survive refreshes; the free-text search is debounced local
 * state. Every filter is sent to the backend — the page never filters the
 * returned list itself.
 */
import { useMemo, useState } from 'react'
import { Container } from 'react-bootstrap'
import { useSearchParams } from 'react-router-dom'

import { api } from '../api/client'
import FilterBar from '../components/FilterBar'
import MovieGrid from '../components/MovieGrid'
import { EmptyState, ErrorView, Loading } from '../components/StateViews'
import { useApi } from '../hooks/useApi'
import { useDebounce } from '../hooks/useDebounce'
import type { MovieFilters } from '../types'

function numParam(value: string | null): number | undefined {
  if (value === null || value === '') return undefined
  const n = Number(value)
  return Number.isNaN(n) ? undefined : n
}

export default function MoviesPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  // The structured filters are the single source of truth from the URL.
  const urlFilters = useMemo(
    () => ({
      genre_id: numParam(searchParams.get('genre_id')),
      director_id: numParam(searchParams.get('director_id')),
      actor_id: numParam(searchParams.get('actor_id')),
      release_year: numParam(searchParams.get('release_year')),
      sort: (searchParams.get('sort') as MovieFilters['sort']) ?? 'title',
    }),
    [searchParams],
  )

  const [searchInput, setSearchInput] = useState('')
  const debouncedSearch = useDebounce(searchInput.trim(), 350)

  // Load the data needed to populate the filter dropdowns (once).
  const meta = useApi(
    () =>
      Promise.all([
        api.getGenres(),
        api.getDirectors(),
        api.getActors(),
        api.getMovies({ sort: 'year' }),
      ]).then(([genres, directors, actors, allMovies]) => ({
        genres,
        directors,
        actors,
        years: Array.from(new Set(allMovies.map((m) => m.release_year))).sort((a, b) => b - a),
      })),
    [],
  )

  // Fetch the (filtered) movie list from the backend whenever a filter changes.
  const queryFilters: MovieFilters = { ...urlFilters, search: debouncedSearch || undefined }
  const movies = useApi(() => api.getMovies(queryFilters), [
    urlFilters.genre_id,
    urlFilters.director_id,
    urlFilters.actor_id,
    urlFilters.release_year,
    urlFilters.sort,
    debouncedSearch,
  ])

  const hasActiveFilters =
    Boolean(searchInput) ||
    urlFilters.genre_id !== undefined ||
    urlFilters.director_id !== undefined ||
    urlFilters.actor_id !== undefined ||
    urlFilters.release_year !== undefined

  function handleChange(patch: Partial<MovieFilters>) {
    // Search is debounced local state; everything else is reflected in the URL.
    if ('search' in patch) {
      setSearchInput(patch.search ?? '')
      return
    }
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        for (const [key, value] of Object.entries(patch)) {
          if (value === undefined || value === '') next.delete(key)
          else next.set(key, String(value))
        }
        return next
      },
      { replace: true },
    )
  }

  function handleClear() {
    setSearchInput('')
    setSearchParams({}, { replace: true })
  }

  return (
    <Container className="py-4">
      <header className="mb-4 py-3">
        <h1 className="display-6 fw-bold mb-2">
          <span className="text-gradient">Discover your next favourite film</span>
        </h1>
        <p className="text-secondary mb-0 fs-5">
          Browse the catalogue and filter by genre, director, actor, or year.
        </p>
      </header>

      {meta.loading && <Loading label="Loading filters…" />}
      {meta.error && <ErrorView message={meta.error} onRetry={meta.reload} />}

      {meta.data && (
        <>
          <FilterBar
            genres={meta.data.genres}
            directors={meta.data.directors}
            actors={meta.data.actors}
            years={meta.data.years}
            filters={{ ...urlFilters, search: searchInput }}
            onChange={handleChange}
            onClear={handleClear}
            hasActiveFilters={hasActiveFilters}
          />

          {movies.loading && <Loading label="Loading movies…" />}
          {movies.error && <ErrorView message={movies.error} onRetry={movies.reload} />}

          {movies.data && (
            <>
              <p className="text-secondary small mb-3" aria-live="polite">
                {movies.data.length} {movies.data.length === 1 ? 'movie' : 'movies'} found
              </p>
              {movies.data.length === 0 ? (
                <EmptyState
                  title="No movies match your filters"
                  message="Try removing a filter or clearing them all."
                />
              ) : (
                <MovieGrid movies={movies.data} />
              )}
            </>
          )}
        </>
      )}
    </Container>
  )
}

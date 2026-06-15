import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { useFavorites } from '../hooks/useFavorites'
import type { MovieListItem } from '../types'

const sampleMovie: MovieListItem = {
  id: 1,
  title: 'Inception',
  release_year: 2010,
  rating: 8.8,
  runtime: 148,
  synopsis: 'A thief who steals corporate secrets…',
  poster_url: null,
  genres: [{ id: 1, name: 'Sci-Fi' }],
  director: { id: 1, name: 'Christopher Nolan' },
}

describe('useFavorites', () => {
  it('starts empty', () => {
    const { result } = renderHook(() => useFavorites())
    expect(result.current.count).toBe(0)
    expect(result.current.isFavorite(1)).toBe(false)
  })

  it('adds and removes a favorite, persisting to localStorage', () => {
    const { result } = renderHook(() => useFavorites())

    act(() => result.current.toggle(sampleMovie))
    expect(result.current.count).toBe(1)
    expect(result.current.isFavorite(1)).toBe(true)
    expect(localStorage.getItem('movie-explorer:favorites')).toContain('Inception')

    act(() => result.current.toggle(sampleMovie))
    expect(result.current.count).toBe(0)
    expect(result.current.isFavorite(1)).toBe(false)
  })

  it('keeps separate hook instances in sync', () => {
    const a = renderHook(() => useFavorites())
    const b = renderHook(() => useFavorites())

    act(() => a.result.current.toggle(sampleMovie))

    // The second instance should observe the change via the change event.
    expect(b.result.current.isFavorite(1)).toBe(true)
  })
})

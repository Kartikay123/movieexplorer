import { afterEach, describe, expect, it, vi } from 'vitest'

import { api, ApiError } from '../api/client'

function mockFetchOnce(body: unknown, ok = true, status = 200) {
  return vi.fn().mockResolvedValue({
    ok,
    status,
    json: async () => body,
  } as Response)
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('api client', () => {
  it('forwards all filters to the backend as query parameters', async () => {
    const fetchMock = mockFetchOnce([])
    vi.stubGlobal('fetch', fetchMock)

    await api.getMovies({ genre_id: 3, director_id: 2, search: 'dark', sort: 'rating' })

    const calledUrl = fetchMock.mock.calls[0][0] as string
    expect(calledUrl).toContain('/movies?')
    expect(calledUrl).toContain('genre_id=3')
    expect(calledUrl).toContain('director_id=2')
    expect(calledUrl).toContain('search=dark')
    expect(calledUrl).toContain('sort=rating')
  })

  it('omits empty/undefined filter values from the query string', async () => {
    const fetchMock = mockFetchOnce([])
    vi.stubGlobal('fetch', fetchMock)

    await api.getMovies({ search: '', genre_id: undefined })

    const calledUrl = fetchMock.mock.calls[0][0] as string
    expect(calledUrl).not.toContain('search=')
    expect(calledUrl).not.toContain('genre_id=')
  })

  it('throws an ApiError carrying the backend detail on a 404', async () => {
    vi.stubGlobal('fetch', mockFetchOnce({ detail: 'Movie not found' }, false, 404))

    await expect(api.getMovie(999)).rejects.toMatchObject({
      name: 'ApiError',
      status: 404,
      message: 'Movie not found',
    })
  })

  it('wraps network failures in a friendly ApiError', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new TypeError('Failed to fetch')),
    )

    const error = await api.getGenres().catch((e) => e)
    expect(error).toBeInstanceOf(ApiError)
    expect(error.status).toBe(0)
  })
})

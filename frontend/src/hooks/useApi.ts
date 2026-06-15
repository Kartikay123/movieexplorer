/**
 * Generic data-fetching hook.
 *
 * Encapsulates the loading / error / data lifecycle (and request cancellation)
 * so every page can fetch from the typed API client without repeating the same
 * boilerplate. Returns a `reload` callback for retrying after an error.
 */

import { useCallback, useEffect, useState } from 'react'

import { ApiError } from '../api/client'

interface UseApiResult<T> {
  data: T | null
  loading: boolean
  error: string | null
  reload: () => void
}

export function useApi<T>(fetcher: () => Promise<T>, deps: unknown[]): UseApiResult<T> {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [nonce, setNonce] = useState(0)

  // Re-create the fetcher only when the caller-provided deps change.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(fetcher, deps)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    run()
      .then((result) => {
        if (active) setData(result)
      })
      .catch((err: unknown) => {
        if (!active) return
        setData(null)
        setError(err instanceof ApiError ? err.message : 'Something went wrong.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    // Ignore the result of an in-flight request if deps change or we unmount.
    return () => {
      active = false
    }
  }, [run, nonce])

  const reload = useCallback(() => setNonce((n) => n + 1), [])

  return { data, loading, error, reload }
}

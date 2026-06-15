/**
 * "Watch later" favorites, persisted to localStorage (bonus feature — no user
 * accounts required).
 *
 * The full movie summary is stored so the Favorites page can render entirely
 * from local data without re-fetching. A custom window event keeps every
 * component that uses the hook in sync within the same tab, while the native
 * `storage` event covers syncing across tabs.
 */

import { useCallback, useEffect, useState } from 'react'

import type { MovieListItem } from '../types'

const STORAGE_KEY = 'movie-explorer:favorites'
const CHANGE_EVENT = 'movie-explorer:favorites-changed'

type FavoritesMap = Record<number, MovieListItem>

function readFavorites(): FavoritesMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as FavoritesMap) : {}
  } catch {
    // Corrupt/blocked storage should never crash the app.
    return {}
  }
}

function writeFavorites(map: FavoritesMap): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map))
  // The native `storage` event does not fire in the tab that made the change,
  // so dispatch our own event to update other hook consumers in this tab.
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoritesMap>(readFavorites)

  useEffect(() => {
    const sync = () => setFavorites(readFavorites())
    window.addEventListener(CHANGE_EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const toggle = useCallback((movie: MovieListItem) => {
    const map = readFavorites()
    if (map[movie.id]) {
      delete map[movie.id]
    } else {
      // Persist only the summary fields needed to render a card.
      map[movie.id] = {
        id: movie.id,
        title: movie.title,
        release_year: movie.release_year,
        rating: movie.rating,
        runtime: movie.runtime,
        synopsis: movie.synopsis,
        poster_url: movie.poster_url,
        genres: movie.genres,
        director: movie.director,
      }
    }
    writeFavorites(map)
  }, [])

  const isFavorite = useCallback((id: number) => Boolean(favorites[id]), [favorites])

  const list = Object.values(favorites).sort((a, b) => a.title.localeCompare(b.title))

  return { favorites: list, count: list.length, isFavorite, toggle }
}

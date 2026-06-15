/**
 * "Watch Later" page (bonus). Renders entirely from localStorage via the
 * useFavorites hook — no backend call required.
 */
import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

import MovieGrid from '../components/MovieGrid'
import { EmptyState } from '../components/StateViews'
import { useFavorites } from '../hooks/useFavorites'

export default function FavoritesPage() {
  const { favorites, count } = useFavorites()

  return (
    <Container className="py-4">
      <header className="mb-4">
        <h1 className="h3 fw-bold text-light mb-1">Watch Later</h1>
        <p className="text-secondary mb-0">
          {count > 0
            ? `${count} ${count === 1 ? 'movie' : 'movies'} saved to watch later.`
            : 'Movies you save will appear here.'}
        </p>
      </header>

      {count === 0 ? (
        <div className="text-center">
          <EmptyState
            title="Your watch list is empty"
            message="Tap the heart on any movie to save it for later."
            icon="🍿"
          />
          <Link to="/" className="btn btn-primary">
            Browse movies
          </Link>
        </div>
      ) : (
        <MovieGrid movies={favorites} />
      )}
    </Container>
  )
}

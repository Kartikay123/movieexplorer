/** A movie summary card used in every grid (browse, profiles, favorites). */
import { Badge, Button, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'

import { useFavorites } from '../hooks/useFavorites'
import type { MovieListItem } from '../types'
import Poster from './Poster'
import RatingBadge from './RatingBadge'

interface MovieCardProps {
  movie: MovieListItem
}

export default function MovieCard({ movie }: MovieCardProps) {
  const { isFavorite, toggle } = useFavorites()
  const favorited = isFavorite(movie.id)

  return (
    <Card className="h-100 surface-card text-light rounded-4 overflow-hidden hover-lift shadow-sm">
      <div className="position-relative">
        <Link to={`/movies/${movie.id}`} aria-label={`View details for ${movie.title}`}>
          <Poster src={movie.poster_url} title={movie.title} year={movie.release_year} zoom />
          <div className="poster-scrim position-absolute bottom-0 start-0 w-100" />
        </Link>

        <RatingBadge
          rating={movie.rating}
          className="position-absolute top-0 start-0 m-2 shadow"
        />

        <Button
          variant={favorited ? 'danger' : 'light'}
          size="sm"
          className="position-absolute top-0 end-0 m-2 rounded-circle d-flex align-items-center justify-content-center shadow"
          style={{ width: 36, height: 36, lineHeight: 1, opacity: favorited ? 1 : 0.92 }}
          onClick={() => toggle(movie)}
          aria-pressed={favorited}
          aria-label={favorited ? 'Remove from watch later' : 'Add to watch later'}
          title={favorited ? 'Remove from watch later' : 'Add to watch later'}
        >
          {favorited ? '♥' : '♡'}
        </Button>
      </div>

      <Card.Body className="d-flex flex-column">
        <Card.Title as="h3" className="h6 mb-1 text-truncate">
          <Link to={`/movies/${movie.id}`} className="text-light">
            {movie.title}
          </Link>
        </Card.Title>

        <div className="text-secondary small mb-2">
          <span>{movie.release_year}</span>
          {movie.director && (
            <>
              <span aria-hidden="true"> · </span>
              <Link to={`/directors/${movie.director.id}`} className="link-info">
                {movie.director.name}
              </Link>
            </>
          )}
        </div>

        <div className="d-flex flex-wrap gap-1 mt-auto">
          {movie.genres.map((genre) => (
            <Link key={genre.id} to={`/?genre_id=${genre.id}`}>
              <Badge bg="secondary" className="fw-normal">
                {genre.name}
              </Badge>
            </Link>
          ))}
        </div>
      </Card.Body>
    </Card>
  )
}

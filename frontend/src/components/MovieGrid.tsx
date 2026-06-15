/**
 * Responsive grid of movie cards. Uses Tailwind's responsive grid utilities
 * (1 column on mobile up to 4 on extra-large screens).
 */
import type { MovieListItem } from '../types'
import MovieCard from './MovieCard'

export default function MovieGrid({ movies }: { movies: MovieListItem[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

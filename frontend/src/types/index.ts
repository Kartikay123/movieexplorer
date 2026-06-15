/**
 * Shared TypeScript types mirroring the backend's Pydantic schemas.
 * Keeping these in one place gives the whole UI a single, typed contract.
 */

export interface Genre {
  id: number
  name: string
}

export interface PersonSummary {
  id: number
  name: string
}

export interface MovieListItem {
  id: number
  title: string
  release_year: number
  rating: number
  runtime: number | null
  synopsis: string
  poster_url: string | null
  genres: Genre[]
  director: PersonSummary | null
}

export interface Review {
  id: number
  author: string
  rating: number
  comment: string
}

export interface MovieDetail extends MovieListItem {
  actors: PersonSummary[]
  reviews: Review[]
}

export interface DirectorListItem {
  id: number
  name: string
  birth_year: number | null
  nationality: string | null
  movie_count: number
}

export interface DirectorDetail {
  id: number
  name: string
  bio: string
  birth_year: number | null
  nationality: string | null
  movies: MovieListItem[]
}

export interface ActorListItem {
  id: number
  name: string
  birth_year: number | null
  nationality: string | null
  movie_count: number
}

export interface ActorDetail {
  id: number
  name: string
  bio: string
  birth_year: number | null
  nationality: string | null
  movies: MovieListItem[]
  genres: Genre[]
}

/** Query parameters accepted by the movies listing endpoint. */
export interface MovieFilters {
  genre_id?: number
  director_id?: number
  actor_id?: number
  release_year?: number
  search?: string
  sort?: 'title' | 'year' | 'rating'
}

export interface ReviewCreate {
  author: string
  rating: number
  comment: string
}

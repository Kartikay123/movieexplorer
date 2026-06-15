import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'

import MovieCard from '../components/MovieCard'
import type { MovieListItem } from '../types'

const movie: MovieListItem = {
  id: 1,
  title: 'Inception',
  release_year: 2010,
  rating: 8.8,
  runtime: 148,
  synopsis: 'A thief who steals corporate secrets…',
  poster_url: null,
  genres: [
    { id: 1, name: 'Sci-Fi' },
    { id: 2, name: 'Thriller' },
  ],
  director: { id: 5, name: 'Christopher Nolan' },
}

function renderCard() {
  return render(
    <MemoryRouter>
      <MovieCard movie={movie} />
    </MemoryRouter>,
  )
}

describe('MovieCard', () => {
  it('renders the key movie details', () => {
    renderCard()
    expect(screen.getAllByText('Inception').length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: 'Christopher Nolan' })).toHaveAttribute(
      'href',
      '/directors/5',
    )
    expect(screen.getByText('Sci-Fi')).toBeInTheDocument()
    expect(screen.getByText('Thriller')).toBeInTheDocument()
    expect(screen.getByLabelText(/rating 8\.8/i)).toBeInTheDocument()
  })

  it('links genres to the filtered movies view', () => {
    renderCard()
    expect(screen.getByText('Sci-Fi').closest('a')).toHaveAttribute('href', '/?genre_id=1')
  })

  it('toggles the watch-later state when the heart button is clicked', async () => {
    const user = userEvent.setup()
    renderCard()

    const addButton = screen.getByRole('button', { name: /add to watch later/i })
    expect(addButton).toHaveAttribute('aria-pressed', 'false')

    await user.click(addButton)

    const removeButton = screen.getByRole('button', { name: /remove from watch later/i })
    expect(removeButton).toHaveAttribute('aria-pressed', 'true')
    expect(localStorage.getItem('movie-explorer:favorites')).toContain('Inception')
  })
})

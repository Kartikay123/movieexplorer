/**
 * Controlled filter/search bar for the movies listing.
 *
 * The component is purely presentational: it reflects the `filters` prop and
 * reports changes via `onChange`. The actual querying happens on the backend —
 * these controls only assemble the query parameters.
 */
import { Button, Col, Form, Row } from 'react-bootstrap'

import type { ActorListItem, DirectorListItem, Genre, MovieFilters } from '../types'

interface FilterBarProps {
  genres: Genre[]
  directors: DirectorListItem[]
  actors: ActorListItem[]
  years: number[]
  filters: MovieFilters
  onChange: (patch: Partial<MovieFilters>) => void
  onClear: () => void
  hasActiveFilters: boolean
}

/** Parse a select's string value into a numeric id (or undefined for "all"). */
function toId(value: string): number | undefined {
  return value ? Number(value) : undefined
}

export default function FilterBar({
  genres,
  directors,
  actors,
  years,
  filters,
  onChange,
  onClear,
  hasActiveFilters,
}: FilterBarProps) {
  return (
    <Form
      className="bg-dark border border-secondary rounded p-3 mb-4"
      onSubmit={(e) => e.preventDefault()}
      role="search"
      aria-label="Filter movies"
    >
      <Row className="g-3 align-items-end">
        <Col xs={12} lg={4}>
          <Form.Label htmlFor="filter-search" className="small text-secondary mb-1">
            Search
          </Form.Label>
          <Form.Control
            id="filter-search"
            type="search"
            placeholder="Search by title…"
            value={filters.search ?? ''}
            onChange={(e) => onChange({ search: e.target.value })}
          />
        </Col>

        <Col xs={6} md={4} lg={2}>
          <Form.Label htmlFor="filter-genre" className="small text-secondary mb-1">
            Genre
          </Form.Label>
          <Form.Select
            id="filter-genre"
            value={filters.genre_id ?? ''}
            onChange={(e) => onChange({ genre_id: toId(e.target.value) })}
          >
            <option value="">All genres</option>
            {genres.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </Form.Select>
        </Col>

        <Col xs={6} md={4} lg={2}>
          <Form.Label htmlFor="filter-director" className="small text-secondary mb-1">
            Director
          </Form.Label>
          <Form.Select
            id="filter-director"
            value={filters.director_id ?? ''}
            onChange={(e) => onChange({ director_id: toId(e.target.value) })}
          >
            <option value="">All directors</option>
            {directors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </Form.Select>
        </Col>

        <Col xs={6} md={4} lg={2}>
          <Form.Label htmlFor="filter-actor" className="small text-secondary mb-1">
            Actor
          </Form.Label>
          <Form.Select
            id="filter-actor"
            value={filters.actor_id ?? ''}
            onChange={(e) => onChange({ actor_id: toId(e.target.value) })}
          >
            <option value="">All actors</option>
            {actors.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </Form.Select>
        </Col>

        <Col xs={6} md={4} lg={2}>
          <Form.Label htmlFor="filter-year" className="small text-secondary mb-1">
            Year
          </Form.Label>
          <Form.Select
            id="filter-year"
            value={filters.release_year ?? ''}
            onChange={(e) => onChange({ release_year: toId(e.target.value) })}
          >
            <option value="">Any year</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </Form.Select>
        </Col>

        <Col xs={6} md={4} lg={2}>
          <Form.Label htmlFor="filter-sort" className="small text-secondary mb-1">
            Sort by
          </Form.Label>
          <Form.Select
            id="filter-sort"
            value={filters.sort ?? 'title'}
            onChange={(e) => onChange({ sort: e.target.value as MovieFilters['sort'] })}
          >
            <option value="title">Title (A–Z)</option>
            <option value="year">Newest first</option>
            <option value="rating">Highest rated</option>
          </Form.Select>
        </Col>

        <Col xs={6} md={4} lg={2}>
          <Button
            variant="outline-light"
            className="w-100"
            onClick={onClear}
            disabled={!hasActiveFilters}
          >
            Clear filters
          </Button>
        </Col>
      </Row>
    </Form>
  )
}

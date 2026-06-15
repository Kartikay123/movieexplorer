/** Browse actors and directors, with a shared name search (filtered server-side). */
import { useState } from 'react'
import { Container, Form, Tab, Tabs } from 'react-bootstrap'

import { api } from '../api/client'
import PersonCard from '../components/PersonCard'
import { EmptyState, ErrorView, Loading } from '../components/StateViews'
import { useApi } from '../hooks/useApi'
import { useDebounce } from '../hooks/useDebounce'
import type { ActorListItem, DirectorListItem } from '../types'

function moviesLabel(count: number): string {
  return `${count} ${count === 1 ? 'movie' : 'movies'}`
}

export default function PeoplePage() {
  const [searchInput, setSearchInput] = useState('')
  const search = useDebounce(searchInput.trim(), 350)

  const actors = useApi(() => api.getActors({ search: search || undefined }), [search])
  const directors = useApi(() => api.getDirectors(search || undefined), [search])

  return (
    <Container className="py-4">
      <header className="mb-4">
        <h1 className="h3 fw-bold text-light mb-1">People</h1>
        <p className="text-secondary mb-0">Explore the actors and directors in the catalogue.</p>
      </header>

      <Form className="mb-4" role="search" onSubmit={(e) => e.preventDefault()}>
        <Form.Control
          type="search"
          placeholder="Search people by name…"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          aria-label="Search people by name"
          style={{ maxWidth: 420 }}
        />
      </Form>

      <Tabs defaultActiveKey="actors" className="mb-4" fill>
        <Tab eventKey="actors" title="Actors">
          <PeopleGrid
            loading={actors.loading}
            error={actors.error}
            onRetry={actors.reload}
            items={actors.data}
            emptyTitle="No actors found"
            renderCard={(a: ActorListItem) => (
              <PersonCard
                key={a.id}
                to={`/actors/${a.id}`}
                name={a.name}
                subtitle={a.nationality ?? undefined}
                meta={moviesLabel(a.movie_count)}
              />
            )}
          />
        </Tab>
        <Tab eventKey="directors" title="Directors">
          <PeopleGrid
            loading={directors.loading}
            error={directors.error}
            onRetry={directors.reload}
            items={directors.data}
            emptyTitle="No directors found"
            renderCard={(d: DirectorListItem) => (
              <PersonCard
                key={d.id}
                to={`/directors/${d.id}`}
                name={d.name}
                subtitle={d.nationality ?? undefined}
                meta={moviesLabel(d.movie_count)}
              />
            )}
          />
        </Tab>
      </Tabs>
    </Container>
  )
}

/** Generic loading/error/empty wrapper around a responsive grid of person cards. */
function PeopleGrid<T>({
  loading,
  error,
  onRetry,
  items,
  emptyTitle,
  renderCard,
}: {
  loading: boolean
  error: string | null
  onRetry: () => void
  items: T[] | null
  emptyTitle: string
  renderCard: (item: T) => React.ReactNode
}) {
  if (loading) return <Loading />
  if (error) return <ErrorView message={error} onRetry={onRetry} />
  if (!items || items.length === 0) return <EmptyState title={emptyTitle} icon="👤" />

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {items.map(renderCard)}
    </div>
  )
}

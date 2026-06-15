/** Director profile — biography and the movies they've directed. */
import { Button, Col, Container, Row } from 'react-bootstrap'
import { Link, useNavigate, useParams } from 'react-router-dom'

import { api } from '../api/client'
import Avatar from '../components/Avatar'
import MovieGrid from '../components/MovieGrid'
import { EmptyState, ErrorView, Loading } from '../components/StateViews'
import { useApi } from '../hooks/useApi'
import type { DirectorDetail } from '../types'

export default function DirectorDetailPage() {
  const { id } = useParams()
  const directorId = Number(id)
  const navigate = useNavigate()

  const { data, loading, error, reload } = useApi<DirectorDetail>(
    () => api.getDirector(directorId),
    [directorId],
  )

  if (loading) return <Loading label="Loading profile…" />
  if (error) {
    const notFound = error.toLowerCase().includes('not found')
    return (
      <Container className="py-5">
        {notFound ? (
          <EmptyState title="Director not found" icon="🔍" />
        ) : (
          <ErrorView message={error} onRetry={reload} />
        )}
        <div className="text-center mt-3">
          <Button variant="outline-light" onClick={() => navigate('/people')}>
            Back to people
          </Button>
        </div>
      </Container>
    )
  }
  if (!data) return null

  return (
    <Container className="py-4">
      <Link to="/people" className="link-info small">
        ← Back to people
      </Link>

      <Row className="align-items-center g-3 my-1">
        <Col xs="auto">
          <Avatar name={data.name} size={96} />
        </Col>
        <Col>
          <h1 className="h2 fw-bold text-light mb-1">{data.name}</h1>
          <p className="text-secondary mb-0">
            Director
            {data.birth_year && <span> · Born {data.birth_year}</span>}
            {data.nationality && <span> · {data.nationality}</span>}
          </p>
        </Col>
      </Row>

      {data.bio && (
        <p className="text-light mt-2" style={{ maxWidth: '70ch' }}>
          {data.bio}
        </p>
      )}

      <section className="mt-4">
        <h2 className="h4 text-light mb-3">
          Filmography <span className="text-secondary fs-6">({data.movies.length})</span>
        </h2>
        {data.movies.length === 0 ? (
          <EmptyState title="No movies on record" />
        ) : (
          <MovieGrid movies={data.movies} />
        )}
      </section>
    </Container>
  )
}

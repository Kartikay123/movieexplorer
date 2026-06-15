/** Actor profile — biography, the genres they've worked in, and their movies. */
import { Badge, Button, Col, Container, Row } from 'react-bootstrap'
import { Link, useNavigate, useParams } from 'react-router-dom'

import { api } from '../api/client'
import Avatar from '../components/Avatar'
import MovieGrid from '../components/MovieGrid'
import { EmptyState, ErrorView, Loading } from '../components/StateViews'
import { useApi } from '../hooks/useApi'
import type { ActorDetail } from '../types'

export default function ActorDetailPage() {
  const { id } = useParams()
  const actorId = Number(id)
  const navigate = useNavigate()

  const { data, loading, error, reload } = useApi<ActorDetail>(
    () => api.getActor(actorId),
    [actorId],
  )

  if (loading) return <Loading label="Loading profile…" />
  if (error) {
    const notFound = error.toLowerCase().includes('not found')
    return (
      <Container className="py-5">
        {notFound ? (
          <EmptyState title="Actor not found" icon="🔍" />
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
          <p className="text-secondary mb-2">
            Actor
            {data.birth_year && <span> · Born {data.birth_year}</span>}
            {data.nationality && <span> · {data.nationality}</span>}
          </p>
          <div className="d-flex flex-wrap gap-2">
            {data.genres.map((genre) => (
              <Link key={genre.id} to={`/?genre_id=${genre.id}`}>
                <Badge bg="secondary" className="fw-normal">
                  {genre.name}
                </Badge>
              </Link>
            ))}
          </div>
        </Col>
      </Row>

      {data.bio && (
        <p className="text-light mt-2" style={{ maxWidth: '70ch' }}>
          {data.bio}
        </p>
      )}

      <section className="mt-4">
        <h2 className="h4 text-light mb-3">
          Movies <span className="text-secondary fs-6">({data.movies.length})</span>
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

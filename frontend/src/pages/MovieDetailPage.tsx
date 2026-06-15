/**
 * Movie detail page — poster, metadata, synopsis, cast, director, genres and
 * reviews. Includes a small form to add a (mock) review, which is POSTed to the
 * backend and recomputes the movie's headline rating.
 */
import { useState } from 'react'
import { Badge, Button, Card, Col, Container, Form, Row } from 'react-bootstrap'
import { Link, useNavigate, useParams } from 'react-router-dom'

import { api, ApiError } from '../api/client'
import Avatar from '../components/Avatar'
import Poster from '../components/Poster'
import RatingBadge from '../components/RatingBadge'
import { EmptyState, ErrorView, Loading } from '../components/StateViews'
import { useApi } from '../hooks/useApi'
import { useFavorites } from '../hooks/useFavorites'
import type { MovieDetail, ReviewCreate } from '../types'

export default function MovieDetailPage() {
  const { id } = useParams()
  const movieId = Number(id)
  const navigate = useNavigate()
  const { isFavorite, toggle } = useFavorites()

  const { data, loading, error, reload } = useApi<MovieDetail>(
    () => api.getMovie(movieId),
    [movieId],
  )

  if (Number.isNaN(movieId)) {
    return (
      <Container className="py-5">
        <EmptyState title="Invalid movie" message="That movie id is not valid." icon="🚫" />
      </Container>
    )
  }

  if (loading) return <Loading label="Loading movie…" />
  if (error) {
    // A 404 from the API is a "not found" state rather than a generic error.
    const notFound = error.toLowerCase().includes('not found')
    return (
      <Container className="py-5">
        {notFound ? (
          <EmptyState
            title="Movie not found"
            message="We couldn't find that movie. It may have been removed."
            icon="🔍"
          />
        ) : (
          <ErrorView message={error} onRetry={reload} />
        )}
        <div className="text-center mt-3">
          <Button variant="outline-light" onClick={() => navigate('/')}>
            Back to movies
          </Button>
        </div>
      </Container>
    )
  }
  if (!data) return null

  const favorited = isFavorite(data.id)

  return (
    <>
      <div className="position-relative overflow-hidden">
        {data.poster_url && (
          <div
            className="detail-backdrop"
            style={{ backgroundImage: `url(${data.poster_url})` }}
            aria-hidden="true"
          />
        )}

        <Container className="py-4 position-relative">
          <Link to="/" className="link-info small">
            ← Back to movies
          </Link>

          <Row className="g-4 mt-1">
            <Col xs={12} md={4} lg={3}>
              <div className="rounded-4 overflow-hidden shadow-lg">
                <Poster src={data.poster_url} title={data.title} year={data.release_year} />
              </div>
              <Button
                variant={favorited ? 'danger' : 'outline-light'}
                className="w-100 mt-3"
                onClick={() => toggle(data)}
                aria-pressed={favorited}
              >
                {favorited ? '♥ In Watch Later' : '♡ Add to Watch Later'}
              </Button>
            </Col>

            <Col xs={12} md={8} lg={9}>
          <div className="d-flex flex-wrap align-items-center gap-3 mb-2">
            <h1 className="h2 fw-bold text-light mb-0">{data.title}</h1>
            <RatingBadge rating={data.rating} />
          </div>

          <div className="text-secondary mb-3">
            <span>{data.release_year}</span>
            {data.runtime && <span> · {data.runtime} min</span>}
            {data.director && (
              <>
                <span> · Directed by </span>
                <Link to={`/directors/${data.director.id}`} className="link-info">
                  {data.director.name}
                </Link>
              </>
            )}
          </div>

          <div className="d-flex flex-wrap gap-2 mb-4">
            {data.genres.map((genre) => (
              <Link key={genre.id} to={`/?genre_id=${genre.id}`}>
                <Badge bg="secondary" className="fw-normal">
                  {genre.name}
                </Badge>
              </Link>
            ))}
          </div>

          <p className="text-light" style={{ maxWidth: '60ch' }}>
            {data.synopsis || 'No synopsis available.'}
          </p>

          <section className="mt-4">
            <h2 className="h5 text-light mb-3">Cast</h2>
            {data.actors.length === 0 ? (
              <p className="text-secondary">No cast information available.</p>
            ) : (
              <div className="d-flex flex-wrap gap-3">
                {data.actors.map((actor) => (
                  <Link
                    key={actor.id}
                    to={`/actors/${actor.id}`}
                    className="d-flex align-items-center gap-2 text-light"
                    style={{ textDecoration: 'none' }}
                  >
                    <Avatar name={actor.name} size={40} />
                    <span>{actor.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </section>
            </Col>
          </Row>
        </Container>
      </div>

      <Container className="pb-5">
        <ReviewsSection movie={data} onReviewAdded={reload} />
      </Container>
    </>
  )
}

/** Reviews list plus an inline "add review" form. */
function ReviewsSection({ movie, onReviewAdded }: { movie: MovieDetail; onReviewAdded: () => void }) {
  return (
    <section className="mt-5">
      <h2 className="h4 text-light mb-3">
        Reviews <span className="text-secondary fs-6">({movie.reviews.length})</span>
      </h2>

      <Row className="g-4">
        <Col xs={12} lg={7}>
          {movie.reviews.length === 0 ? (
            <p className="text-secondary">No reviews yet. Be the first to add one!</p>
          ) : (
            <div className="d-flex flex-column gap-3">
              {movie.reviews.map((review) => (
                <Card key={review.id} className="bg-dark text-light border-secondary">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <span className="fw-semibold">{review.author}</span>
                      <RatingBadge rating={review.rating} />
                    </div>
                    <p className="mb-0 text-secondary">{review.comment}</p>
                  </Card.Body>
                </Card>
              ))}
            </div>
          )}
        </Col>
        <Col xs={12} lg={5}>
          <ReviewForm movieId={movie.id} onSubmitted={onReviewAdded} />
        </Col>
      </Row>
    </section>
  )
}

function ReviewForm({ movieId, onSubmitted }: { movieId: number; onSubmitted: () => void }) {
  const [form, setForm] = useState<ReviewCreate>({ author: '', rating: 8, comment: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setError(null)

    if (!form.author.trim()) {
      setError('Please enter your name.')
      return
    }

    setSubmitting(true)
    try {
      await api.addReview(movieId, { ...form, author: form.author.trim() })
      setForm({ author: '', rating: 8, comment: '' })
      onSubmitted()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not submit review.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card className="bg-dark text-light border-secondary">
      <Card.Body>
        <Card.Title as="h3" className="h6 mb-3">
          Add your review
        </Card.Title>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-2" controlId="review-author">
            <Form.Label className="small text-secondary mb-1">Your name</Form.Label>
            <Form.Control
              value={form.author}
              maxLength={80}
              onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
              placeholder="e.g. Alex"
              required
            />
          </Form.Group>

          <Form.Group className="mb-2" controlId="review-rating">
            <Form.Label className="small text-secondary mb-1">
              Rating: <span className="text-warning">{form.rating.toFixed(1)}</span> / 10
            </Form.Label>
            <Form.Range
              min={0}
              max={10}
              step={0.5}
              value={form.rating}
              onChange={(e) => setForm((f) => ({ ...f, rating: Number(e.target.value) }))}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="review-comment">
            <Form.Label className="small text-secondary mb-1">Comment</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              maxLength={1000}
              value={form.comment}
              onChange={(e) => setForm((f) => ({ ...f, comment: e.target.value }))}
              placeholder="What did you think?"
            />
          </Form.Group>

          {error && <p className="text-danger small">{error}</p>}

          <Button type="submit" variant="primary" disabled={submitting}>
            {submitting ? 'Submitting…' : 'Submit review'}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  )
}

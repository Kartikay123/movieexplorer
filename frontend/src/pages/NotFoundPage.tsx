/** Catch-all 404 route. */
import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

import { EmptyState } from '../components/StateViews'

export default function NotFoundPage() {
  return (
    <Container className="py-5 text-center">
      <EmptyState
        title="Page not found"
        message="The page you're looking for doesn't exist."
        icon="🗺️"
      />
      <Link to="/" className="btn btn-primary">
        Go home
      </Link>
    </Container>
  )
}

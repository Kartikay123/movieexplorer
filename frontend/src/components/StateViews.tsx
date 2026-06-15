/**
 * Small presentational components for the three non-happy-path UI states:
 * loading, error (with retry), and empty results. Centralising them keeps every
 * page's edge-case handling consistent.
 */
import { Alert, Button, Spinner } from 'react-bootstrap'

export function Loading({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center text-secondary py-5">
      <Spinner animation="border" role="status" variant="light" />
      <span className="mt-3">{label}</span>
    </div>
  )
}

export function ErrorView({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <Alert variant="danger" className="text-center my-4 mx-auto" style={{ maxWidth: 540 }}>
      <Alert.Heading className="h6">Something went wrong</Alert.Heading>
      <p className="mb-3">{message}</p>
      {onRetry && (
        <Button variant="outline-light" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </Alert>
  )
}

export function EmptyState({
  title,
  message,
  icon = '🎬',
}: {
  title: string
  message?: string
  icon?: string
}) {
  return (
    <div className="text-center text-secondary py-5">
      <div style={{ fontSize: '2.5rem' }} aria-hidden="true">
        {icon}
      </div>
      <h2 className="h5 mt-2 text-light">{title}</h2>
      {message && <p className="mb-0">{message}</p>}
    </div>
  )
}

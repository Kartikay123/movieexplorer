/** A compact card linking to an actor or director profile. */
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'

import Avatar from './Avatar'

interface PersonCardProps {
  to: string
  name: string
  subtitle?: string
  meta?: string
}

export default function PersonCard({ to, name, subtitle, meta }: PersonCardProps) {
  return (
    <Card
      as={Link}
      to={to}
      className="h-100 bg-dark text-light border-secondary hover-lift"
      style={{ textDecoration: 'none' }}
    >
      <Card.Body className="d-flex align-items-center gap-3">
        <Avatar name={name} />
        <div className="min-w-0">
          <div className="fw-semibold text-truncate">{name}</div>
          {subtitle && <div className="small text-secondary">{subtitle}</div>}
          {meta && <div className="small text-info">{meta}</div>}
        </div>
      </Card.Body>
    </Card>
  )
}

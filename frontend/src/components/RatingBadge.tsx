/** A translucent star + numeric rating pill (rating is on a 0–10 scale). */
interface RatingBadgeProps {
  rating: number
  className?: string
}

export default function RatingBadge({ rating, className = '' }: RatingBadgeProps) {
  return (
    <span
      className={`d-inline-flex align-items-center gap-1 px-2 py-1 rounded-pill ${className}`}
      style={{
        background: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        fontSize: '0.8rem',
        fontWeight: 600,
      }}
      aria-label={`Rating ${rating.toFixed(1)} out of 10`}
    >
      <span aria-hidden="true" style={{ color: '#fbbf24' }}>
        ★
      </span>
      <span className="text-white">{rating.toFixed(1)}</span>
    </span>
  )
}

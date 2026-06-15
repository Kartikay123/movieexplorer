/**
 * Movie poster image with a graceful fallback.
 *
 * The generated gradient ({@link PosterPlaceholder}) is always rendered behind
 * the image, so it shows while the real poster loads and remains visible if the
 * URL is missing or fails to load (e.g. offline / blocked host).
 */
import { useState } from 'react'

import PosterPlaceholder from './PosterPlaceholder'

interface PosterProps {
  src: string | null
  title: string
  year?: number
  /** Adds a hover zoom effect (used on clickable cards). */
  zoom?: boolean
  className?: string
}

export default function Poster({ src, title, year, zoom = false, className = '' }: PosterProps) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(src) && !failed

  return (
    <div
      className={`position-relative overflow-hidden ${zoom ? 'poster-zoom' : ''} ${className}`}
      style={{ aspectRatio: '2 / 3', width: '100%' }}
    >
      {/* Fallback / loading background. */}
      <div className="position-absolute top-0 start-0 w-100 h-100">
        <PosterPlaceholder title={title} year={year} className="h-100" />
      </div>

      {showImage && (
        <img
          src={src as string}
          alt={`${title} poster`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ objectFit: 'cover' }}
        />
      )}
    </div>
  )
}

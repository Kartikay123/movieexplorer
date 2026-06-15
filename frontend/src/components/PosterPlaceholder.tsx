/**
 * A deterministic gradient "poster" rendered from a movie's title.
 *
 * Using a generated placeholder (rather than external image URLs) keeps the app
 * fully self-contained and free of broken images / third-party requests — the
 * same title always produces the same colours.
 */

interface PosterPlaceholderProps {
  title: string
  year?: number
  className?: string
}

/** Map an arbitrary string to a stable hue in the range [0, 360). */
function hueFromString(value: string): number {
  let hash = 0
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) % 360
  }
  return hash
}

export default function PosterPlaceholder({ title, year, className = '' }: PosterPlaceholderProps) {
  const hue = hueFromString(title)
  const background = `linear-gradient(135deg, hsl(${hue} 55% 38%), hsl(${
    (hue + 45) % 360
  } 60% 18%))`

  return (
    <div
      className={`d-flex flex-column justify-content-end p-3 ${className}`}
      style={{ background, aspectRatio: '2 / 3', width: '100%' }}
      role="img"
      aria-label={`Poster for ${title}`}
    >
      <span className="fw-bold text-white" style={{ fontSize: '1.1rem', lineHeight: 1.2 }}>
        {title}
      </span>
      {year !== undefined && <span className="text-white-50 small">{year}</span>}
    </div>
  )
}

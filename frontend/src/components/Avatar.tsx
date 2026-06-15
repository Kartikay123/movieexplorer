/** A circular initials avatar with a deterministic colour derived from the name. */
interface AvatarProps {
  name: string
  size?: number
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/)
  return parts
    .slice(0, 2)
    .map((p) => p.charAt(0))
    .join('')
    .toUpperCase()
}

function hueFromString(value: string): number {
  let hash = 0
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) % 360
  }
  return hash
}

export default function Avatar({ name, size = 56 }: AvatarProps) {
  const hue = hueFromString(name)
  return (
    <div
      className="d-flex align-items-center justify-content-center flex-shrink-0 fw-bold text-white rounded-circle"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(135deg, hsl(${hue} 55% 42%), hsl(${
          (hue + 45) % 360
        } 60% 24%))`,
      }}
      aria-hidden="true"
    >
      {initials(name)}
    </div>
  )
}

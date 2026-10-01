import { Link } from 'react-router-dom'

/**
 * Brand mark: an "E" monogram drawn with rounded strokes on a white
 * rounded-square tile. The bronze dot on the middle bar is the trap
 * point - a small accent carried into the favicon and og-image.
 */
export default function Logo({ light = false }) {
  return (
    <Link to="/" className={`logo${light ? ' logo--light' : ''}`} aria-label="Evitrap - home">
      <svg className="logo__mark" viewBox="0 0 36 36" role="img" aria-hidden="true">
        <rect x="1" y="1" width="34" height="34" rx="9" fill="#ffffff" stroke="#c2cfcf" />
        {/* E monogram */}
        <g stroke="#0f766e" strokeWidth="3.2" strokeLinecap="round" fill="none">
          <path d="M13.5 11 V25" />
          <path d="M13.5 11 H22.5" />
          <path d="M13.5 18 H20" />
          <path d="M13.5 25 H22.5" />
        </g>
        <circle cx="21.8" cy="18" r="1.9" fill="#a87b33" />
      </svg>
      <span className="logo__word">
        <em>Evitrap</em>
      </span>
    </Link>
  )
}

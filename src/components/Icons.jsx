const base = {
  fill: 'none',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function ArrowRight({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" {...base}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

export function DragArrows({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" {...base}>
      <path d="m9 7-5 5 5 5" />
      <path d="m15 7 5 5-5 5" />
    </svg>
  )
}

export function Plus({ size = 18, color = '#c67139' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke={color} strokeWidth="2.2" {...base}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  )
}

const FEATURE_PATHS = {
  drop: (
    <>
      <path d="M12 2s4 4.5 4 8a4 4 0 0 1-8 0c0-3.5 4-8 4-8Z" />
      <path d="M5 15c0 4 3 7 7 7s7-3 7-7" />
    </>
  ),
  face: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 15c.9.7 1.9 1 3 1s2.1-.3 3-1" />
      <path d="M9 9.5h.01M15 9.5h.01" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21c5-3 8-6.8 8-11a8 8 0 0 0-16 0c0 4.2 3 8 8 11Z" />
      <path d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
    </>
  ),
  stack: (
    <>
      <path d="M3 8.5 12 4l9 4.5-9 4.5-9-4.5Z" />
      <path d="m3 13.5 9 4.5 9-4.5" />
    </>
  ),
}

export function FeatureIcon({ name, size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="#f6a06b" strokeWidth="1.7" {...base}>
      {FEATURE_PATHS[name]}
    </svg>
  )
}

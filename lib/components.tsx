import Link from 'next/link'

export function KPI({ value, label }: { value: string; label: string }) {
  return (
    <div className="scf-kpi">
      <b>{value}</b>
      <span>{label}</span>
    </div>
  )
}

export function Chart({ data }: { data: { stars: number; pct: number }[] }) {
  const rows = data
  const width = 520
  const rowH = 34
  const height = rows.length * rowH + 10
  return (
    <svg
      className="scf-chart"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Distribution of the 198 Trustpilot ratings for seadon.co by star level"
    >
      {rows.map((r, i) => {
        const y = i * rowH + 6
        const w = Math.round((r.pct / 100) * (width - 150))
        const isNeg = r.stars <= 2
        return (
          <g key={r.stars}>
            <text x={0} y={y + 14} fontSize={12} fill="currentColor" opacity={0.8}>
              {r.stars} star
            </text>
            <rect x={62} y={y + 3} width={width - 150} height={14} rx={3} fill="currentColor" opacity={0.09} />
            <rect
              x={62}
              y={y + 3}
              width={Math.max(w, 2)}
              height={14}
              rx={3}
              fill={isNeg ? '#b4453a' : '#2f7a5a'}
              opacity={0.85}
            />
            <text x={70 + (width - 150)} y={y + 14} fontSize={12} fill="currentColor" opacity={0.9}>
              {r.pct}%
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function CaseCard({
  id,
  headline,
  quote,
  date,
  rating,
  sourceUrl,
  sourceLabel,
  verifiable
}: {
  id: string
  headline: string
  quote: string
  date: string
  rating: number
  sourceUrl: string
  sourceLabel: string
  verifiable: string
}) {
  return (
    <div className="scf-case">
      <p style={{ margin: 0, fontWeight: 600 }}>
        <span className={rating <= 2 ? 'scf-score' : 'scf-good'}>{rating}★</span> {headline}
      </p>
      <p style={{ margin: '.45rem 0' }}>
        <q>{quote}</q>
      </p>
      <p className="scf-meta">
        {id} · {date} ·{' '}
        <a href={sourceUrl} rel="nofollow noopener" target="_blank">
          {sourceLabel}
        </a>
      </p>
      <p className="scf-meta">Checkable point: {verifiable}</p>
    </div>
  )
}

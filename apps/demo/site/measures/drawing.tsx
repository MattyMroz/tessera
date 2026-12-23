import type { CSSProperties } from 'react'
import type { Picture, Stroke } from './lay-out'
import type { Label, Tone } from './place-labels'

const COLORS: Readonly<Record<Tone, string>> = {
  height: 'var(--ts-color-info)',
  gap: 'var(--ts-color-warning)',
  line: 'var(--ts-color-success)',
  corner: 'var(--ts-color-function)',
  wrong: 'var(--ts-color-danger)',
}

const LETTERS: CSSProperties = { fontFamily: 'var(--ts-type-code-family)', fontSize: 10, fontWeight: 500 }

export function Drawing({ bands, strokes, circles, labels }: Picture) {
  return (
    <>
      {bands.map(({ area, tone }, index) => (
        <rect key={index} x={area.left} y={area.top} width={area.right - area.left} height={area.bottom - area.top} fill={COLORS[tone]} fillOpacity={0.25} />
      ))}
      {strokes.map((stroke, index) => (
        <Line key={index} {...stroke} />
      ))}
      {circles.map(({ x, y, radius }, index) => (
        <g key={index} fill="none" stroke={COLORS.corner}>
          <circle cx={x} cy={y} r={radius} />
          <circle cx={x} cy={y} r={1.5} fill={COLORS.corner} />
        </g>
      ))}
      {labels.map((label, index) => (
        <Tag key={index} {...label} />
      ))}
    </>
  )
}

function Line({ from, to, tone, look }: Stroke) {
  const dashes = look === 'dashed' ? { strokeDasharray: '4 3' } : {}
  return <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={COLORS[tone]} strokeOpacity={look === 'faint' ? 0.4 : 1} {...dashes} />
}

function Tag({ text, tone, area }: Label) {
  const { left, top, right, bottom } = area
  return (
    <g>
      <rect x={left} y={top} width={right - left} height={bottom - top} rx={3} fill={COLORS[tone]} />
      <text x={(left + right) / 2} y={(top + bottom) / 2} textAnchor="middle" dominantBaseline="central" fill="var(--ts-color-on-ink)" style={LETTERS}>
        {text}
      </text>
    </g>
  )
}

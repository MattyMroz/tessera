import type { ReactNode } from 'react'

// ── Types ─────────────────────────────────────────────────────────────────────

const HUES = {
  outer: 'var(--ts-color-code-name)',
  inner: 'var(--ts-color-code-number)',
  gap: 'var(--ts-color-code-string)',
  size: 'var(--ts-color-code-word)',
  ink: 'var(--ts-color-label)',
} as const

const TOKENS = { outer: 'name', inner: 'number', gap: 'string', size: 'word', ink: undefined } as const

export type Hue = keyof typeof HUES

type Place = { readonly x: number; readonly y: number }

// ── Drawings ──────────────────────────────────────────────────────────────────

const TICK = 4
const DASH = '4 4'

export function Blueprint({ children }: { readonly children: ReactNode }) {
  return (
    <svg aria-hidden="true" fill="none" className="pointer-events-none absolute inset-0 size-full overflow-visible">
      {children}
    </svg>
  )
}

export function Ring({ d, hue }: { readonly d: string; readonly hue: Hue }) {
  return <path d={d} stroke={HUES[hue]} strokeWidth={1.5} strokeDasharray={DASH} strokeLinecap="round" />
}

export function Outline({ d, hue }: { readonly d: string; readonly hue?: Hue }) {
  return <path d={d} stroke={HUES[hue ?? 'ink']} strokeWidth={hue === undefined ? 2.5 : 1.5} strokeLinejoin="round" />
}

export function Area({ d, hue }: { readonly d: string; readonly hue: Hue }) {
  return <path d={d} fill={HUES[hue]} fillOpacity={0.35} />
}

export function Line({ from, to, hue }: { readonly from: Place; readonly to: Place; readonly hue: Hue }) {
  return <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={HUES[hue]} strokeWidth={1.5} strokeLinecap="round" />
}

export function Square({ x, y, size, hue, filled }: { readonly x: number; readonly y: number; readonly size: number; readonly hue: Hue; readonly filled: boolean }) {
  return <rect x={x} y={y} width={size} height={size} fill={HUES[hue]} fillOpacity={filled ? 1 : 0} stroke={HUES[hue]} strokeWidth={1.5} />
}

export function Dot({ at, hue }: { readonly at: Place; readonly hue: Hue }) {
  return <circle cx={at.x} cy={at.y} r={3} fill={HUES[hue]} />
}

export function Ruler({ from, to, hue }: { readonly from: Place; readonly to: Place; readonly hue: Hue }) {
  const length = Math.hypot(to.x - from.x, to.y - from.y)
  if (length === 0) return null
  const tick = { x: (-(to.y - from.y) / length) * TICK, y: ((to.x - from.x) / length) * TICK }
  return (
    <>
      <Line from={from} to={to} hue={hue} />
      {[from, to].map(({ x, y }, index) => (
        <Line key={index} from={{ x: x - tick.x, y: y - tick.y }} to={{ x: x + tick.x, y: y + tick.y }} hue={hue} />
      ))}
    </>
  )
}

export function Label({ at, hue, anchor, children }: { readonly at: Place; readonly hue: Hue; readonly anchor?: 'start' | 'middle' | 'end'; readonly children: ReactNode }) {
  return (
    <text
      x={at.x}
      y={at.y}
      fill={HUES[hue]}
      stroke="var(--ts-color-secondary-background)"
      strokeWidth={4}
      strokeLinejoin="round"
      paintOrder="stroke"
      textAnchor={anchor ?? 'middle'}
      dominantBaseline="central"
      fontFamily="var(--ts-type-family-mono)"
      fontSize="var(--ts-type-detail-size)"
      fontWeight="var(--ts-type-weight-semibold)"
    >
      {children}
    </text>
  )
}

// ── Formulas ──────────────────────────────────────────────────────────────────

export function Formula({ name, children }: { readonly name: string; readonly children: ReactNode }) {
  return (
    <div className="flex flex-col">
      <span data-recipe="text" data-variant="description">
        {name}
      </span>
      <span data-recipe="code">{children}</span>
    </div>
  )
}

export function Term({ hue, children }: { readonly hue: Hue; readonly children: ReactNode }) {
  return (
    <span data-slot="token" data-token={TOKENS[hue]}>
      {children}
    </span>
  )
}

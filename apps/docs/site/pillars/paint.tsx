import type { ComponentProps, CSSProperties } from 'react'

// ── Types ─────────────────────────────────────────────────────────────────────

export type PillarValue = `--ts-${string}`

type Property = keyof CSSProperties | 'cornerShape'

export type Paint = { readonly [Name in Property]?: PillarValue | 'solid' }

export type PillarOverrides = Readonly<Record<`--${string}`, string | number>>

type Painting = {
  readonly paint?: Paint | undefined
  readonly values?: PillarOverrides | undefined
  readonly zoom?: number | undefined
}

// ── Paint ─────────────────────────────────────────────────────────────────────

function styleOf({ paint, values, zoom }: Painting): CSSProperties {
  const painted = Object.entries(paint ?? {}).map(([property, value]) => [property, value === 'solid' ? value : `var(${value})`])
  return { zoom, ...values, ...Object.fromEntries(painted) } as CSSProperties
}

export function Painted({ paint, values, zoom, ...span }: Painting & Omit<ComponentProps<'span'>, 'style'>) {
  return <span {...span} data-zoom={zoom} style={styleOf({ paint, values, zoom })} />
}

export function Scope({ paint, values, zoom, ...div }: Painting & Omit<ComponentProps<'div'>, 'style'>) {
  return <div {...div} data-zoom={zoom} style={styleOf({ paint, values, zoom })} />
}

export function zoomOf(element: Element): number {
  return Number(element.closest('[data-zoom]')?.getAttribute('data-zoom') ?? 1)
}

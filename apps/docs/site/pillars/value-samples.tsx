import type { ReactNode } from 'react'
import { Painted, type Paint, type PillarValue } from './paint'

export type Draw = (name: PillarValue) => ReactNode

function read(name: PillarValue, property: string) {
  return { 'data-value': name, 'data-read': property }
}

function tile(property: keyof Paint, css: string, rest: Paint = {}): Draw {
  return (name) => <Painted {...read(name, css)} className="block size-10" paint={{ borderRadius: '--ts-shape-box', ...rest, [property]: name }} />
}

// ── Samples ───────────────────────────────────────────────────────────────────

export const length: Draw = (name) => <Painted {...read(name, 'width')} className="block h-2 shrink-0" paint={{ width: name, background: '--ts-color-label' }} />

export const capLength: Draw = (name) => (
  <Painted {...read(name, 'width')} className="block h-2" paint={{ width: name, fontSize: '--ts-size-text', fontFamily: '--ts-type-family-sans', background: '--ts-color-label' }} />
)

export const stroke: Draw = (name) => (
  <Painted {...read(name, name)} className="block size-8" paint={{ strokeWidth: name }}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 12 5 5L20 7" />
    </svg>
  </Painted>
)

export const offset: Draw = (name) => <Painted {...read(name, 'margin-left')} className="block" paint={{ marginLeft: name }} />

export const corner: Draw = (name) => (
  <Painted {...read(name, 'border-top-left-radius')} className="block h-10 w-14" paint={{ borderTopLeftRadius: name, background: '--ts-color-quaternary-label' }} />
)

export const curve: Draw = (name) => (
  <Painted {...read(name, 'corner-top-left-shape')} className="block size-10" paint={{ cornerShape: name, borderRadius: '--ts-space-dialog', background: '--ts-color-quaternary-label' }} />
)

export const color: Draw = tile('background', 'background-color')

export const image: Draw = tile('background', 'background-image', { color: '--ts-color-quaternary-label' })

export const shadow: Draw = tile('boxShadow', 'box-shadow', { background: '--ts-depth-raised-bg' })

export const drop: Draw = tile('filter', 'filter', { background: '--ts-depth-raised-bg' })

export const glass: Draw = tile('backdropFilter', 'backdrop-filter', { background: '--ts-depth-overlay-bg' })

export const opacity: Draw = tile('opacity', 'opacity', { background: '--ts-state-ink' })

export const scale: Draw = tile('scale', 'scale', { background: '--ts-color-quaternary-label' })

export const turn: Draw = tile('rotate', 'rotate', { background: '--ts-color-quaternary-label' })

const PILE = [2, 1, 0]

export const pile: Draw = (name) => (
  <span {...read(name, name)} className="relative mt-3 block h-7 w-16">
    {PILE.map((place) => (
      <Painted
        key={place}
        className="absolute inset-0 block"
        values={{ '--_less': `calc(1 - ${place} * var(${name}))`, '--_up': `0 calc(${-place} * var(--ts-space-inset))` }}
        paint={{ scale: '--_less', translate: '--_up', background: '--ts-depth-overlay-bg', boxShadow: '--ts-depth-overlay-shadow', borderRadius: '--ts-shape-box' }}
      />
    ))}
  </span>
)

export const layer: Draw =(name) => <Painted {...read(name, 'z-index')} className="block" paint={{ zIndex: name }} />

export const cursor: Draw = tile('cursor', 'cursor', { background: '--ts-color-quaternary-label' })

export const time: Draw = (name) => (
  <Painted
    {...read(name, 'transition-duration')}
    className="block h-2 shrink-0"
    values={{ '--_long': `calc(var(${name}) / 1s * 160px)` }}
    paint={{ transitionDuration: name, width: '--_long', background: '--ts-color-label' }}
  />
)

export const ease: Draw = (name) => <Painted {...read(name, 'transition-timing-function')} className="block" paint={{ transitionTimingFunction: name }} />

export const letters = (property: 'fontSize' | 'lineHeight' | 'fontFamily' | 'fontWeight' | 'letterSpacing', css?: string): Draw =>
  function Letters(name) {
    return (
      <Painted {...read(name, css ?? name)} className="block" paint={{ [property]: name }}>
        Aa
      </Painted>
    )
  }

export const mask: Draw = (name) => <Painted {...read(name, 'mask-image')} className="block h-10 w-14" paint={{ mask: name, background: '--ts-color-quaternary-label' }} />

export const joint =
  (corner: 'borderTopLeftRadius' | 'borderTopRightRadius' | 'borderBottomLeftRadius' | 'borderBottomRightRadius'): Draw =>
  (name) => (
    <Painted className="block size-10" paint={{ borderRadius: '--ts-shape-joint', [corner]: '--ts-shape-control', background: '--ts-color-quaternary-label' }}>
      <span {...read(name, name)} />
    </Painted>
  )

export const plain: Draw = (name) => <span {...read(name, name)} />

export function inside(surface: Readonly<Record<`data-${string}`, string>>, draw: Draw): Draw {
  return (name) => <span {...surface}>{draw(name)}</span>
}

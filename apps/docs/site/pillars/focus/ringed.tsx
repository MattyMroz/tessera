import type { ReactNode } from 'react'
import { Scope, type Paint, type PillarOverrides, type PillarValue } from '../paint'

const RING: Paint = { outlineWidth: '--ts-focus-width', outlineStyle: 'solid', outlineColor: '--ts-focus-color' }

const PLACES: Readonly<Record<'outside' | 'inside' | 'field', { readonly paint: Paint; readonly values?: PillarOverrides }>> = {
  outside: { paint: { ...RING, outlineOffset: '--ts-focus-offset' } },
  inside: { paint: { ...RING, outlineOffset: '--ts-focus-offset-inset' } },
  field: {
    paint: { outlineWidth: '--ts-shape-stroke', outlineStyle: 'solid', outlineColor: '--ts-focus-field-color', outlineOffset: '--_within', boxShadow: '--_halo' },
    values: { '--_within': 'calc(-1 * var(--ts-shape-stroke))', '--_halo': '0 0 0 var(--ts-focus-halo) var(--ts-focus-halo-color)' },
  },
}

export type RingPlace = keyof typeof PLACES

export type RingedProps = {
  readonly place?: RingPlace
  readonly corner?: PillarValue
  readonly children: ReactNode
}

export function Ringed({ place = 'outside', corner = '--ts-shape-control', children }: RingedProps) {
  const { paint, values } = PLACES[place]
  return (
    <Scope
      data-layer="ringed"
      values={values}
      paint={{ ...paint, borderRadius: corner, cornerShape: '--ts-shape-control-corner' }}
      className={place === 'outside' ? 'flex w-max' : 'grid min-w-0 grid-cols-1'}
    >
      {children}
    </Scope>
  )
}

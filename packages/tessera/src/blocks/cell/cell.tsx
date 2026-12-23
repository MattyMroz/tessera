'use client'

import type { ReactNode } from 'react'
import { ring } from '../ring/ring'
import { isFilled } from './native'

export type CellPlaces = {
  readonly icon?: ReactNode
  readonly children?: ReactNode
  readonly input?: ReactNode
  readonly end?: ReactNode
  readonly iconEnd?: ReactNode
  readonly cells?: ReactNode
  readonly cellsEnd?: ReactNode
}

type CellProps = CellPlaces & {
  readonly cover?: ReactNode
  readonly edge?: boolean | undefined
}

type Edge = 'cells' | 'icon' | undefined

type Edges = { readonly 'data-start': Edge; readonly 'data-finish': Edge }

const IN = { 'data-place': 'in', 'data-ground': 'fill' } as const

export function edgesOf({ icon, iconEnd, cells, cellsEnd }: CellPlaces): Edges {
  return {
    'data-start': isFilled(cells) ? 'cells' : isFilled(icon) ? 'icon' : undefined,
    'data-finish': isFilled(cellsEnd) ? 'cells' : isFilled(iconEnd) ? 'icon' : undefined,
  }
}

export function Cell({ icon, children, input, end, iconEnd, cells, cellsEnd, cover, edge }: CellProps) {
  return (
    <span data-block="cell">
      {isFilled(cells) && (
        <span data-slot="cells" {...IN}>
          {cells}
        </span>
      )}
      {isFilled(icon) && <span data-slot="icon">{icon}</span>}
      {isFilled(children) && <span data-slot="label">{children}</span>}
      {input}
      {isFilled(end) && <span data-slot="end">{end}</span>}
      {isFilled(iconEnd) && <span data-slot="iconEnd">{iconEnd}</span>}
      {isFilled(cellsEnd) && (
        <span data-slot="cellsEnd" {...IN}>
          {cellsEnd}
        </span>
      )}
      {isFilled(cover) && <span data-part="cover">{cover}</span>}
      {edge && <span {...ring('edge')} />}
    </span>
  )
}

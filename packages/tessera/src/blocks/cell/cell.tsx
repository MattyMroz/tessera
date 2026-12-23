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
  readonly ground: 'fill' | 'ink'
  readonly description?: ReactNode
}

type Edge = 'cells' | 'icon' | undefined

type Edges = { readonly 'data-start': Edge; readonly 'data-finish': Edge }


export function edgesOf({ icon, iconEnd, cells, cellsEnd }: CellPlaces): Edges {
  return {
    'data-start': isFilled(cells) ? 'cells' : isFilled(icon) ? 'icon' : undefined,
    'data-finish': isFilled(cellsEnd) ? 'cells' : isFilled(iconEnd) ? 'icon' : undefined,
  }
}

export function Cell({ icon, children, input, end, iconEnd, cells, cellsEnd, cover, edge, ground, description }: CellProps) {
  const under = { 'data-ground': ground }
  const inside = { ...under, 'data-place': 'in' }
  return (
    <span data-block="cell">
      {isFilled(cells) && (
        <span data-slot="cells" {...inside}>
          {cells}
        </span>
      )}
      {isFilled(icon) && (
        <span data-slot="icon" {...under}>
          {icon}
        </span>
      )}
      {isFilled(children) && (
        <span data-slot="label" {...under}>
          {children}
        </span>
      )}
      {isFilled(description) && <span data-slot="description">{description}</span>}
      {input}
      {isFilled(end) && <span data-slot="end">{end}</span>}
      {isFilled(iconEnd) && (
        <span data-slot="iconEnd" {...under}>
          {iconEnd}
        </span>
      )}
      {isFilled(cellsEnd) && (
        <span data-slot="cellsEnd" {...inside}>
          {cellsEnd}
        </span>
      )}
      {isFilled(cover) && <span data-part="cover">{cover}</span>}
      {edge && <span {...ring('edge')} />}
    </span>
  )
}

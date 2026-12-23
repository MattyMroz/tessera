import type { ReactNode } from 'react'
import { flag, isFilled } from './native'

export type CellPlaces = {
  readonly icon?: ReactNode
  readonly children?: ReactNode
  readonly end?: ReactNode
  readonly iconEnd?: ReactNode
  readonly cells?: ReactNode
  readonly cellsEnd?: ReactNode
}

type CellProps = CellPlaces & { readonly input?: ReactNode; readonly cover?: ReactNode }

type Edge = 'cells' | 'icon' | undefined

type Edges = { readonly 'data-start': Edge; readonly 'data-finish': Edge }

const IN = { 'data-place': 'in', 'data-ground': 'fill' } as const

export function edgesOf({ icon, iconEnd, cells, cellsEnd }: CellPlaces): Edges {
  return {
    'data-start': isFilled(cells) ? 'cells' : isFilled(icon) ? 'icon' : undefined,
    'data-finish': isFilled(cellsEnd) ? 'cells' : isFilled(iconEnd) ? 'icon' : undefined,
  }
}

export function Cell({ icon, children, end, iconEnd, cells, cellsEnd, input, cover }: CellProps) {
  return (
    <span data-block="cell" data-covered={flag(isFilled(cover))}>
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
      {isFilled(cover) && <span data-slot="cover">{cover}</span>}
    </span>
  )
}

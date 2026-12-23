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

function CellGroup({ children }: { readonly children: ReactNode }) {
  return (
    <span data-slot="cells" data-place="in" data-ground="fill">
      {children}
    </span>
  )
}

export function Cell({ icon, children, end, iconEnd, cells, cellsEnd, input, cover }: CellProps) {
  const finish = isFilled(cellsEnd) ? 'cells' : isFilled(iconEnd) ? 'icon' : undefined
  return (
    <span data-block="cell" data-covered={flag(isFilled(cover))} data-start={isFilled(cells) ? 'cells' : undefined} data-finish={finish}>
      {isFilled(cells) && <CellGroup>{cells}</CellGroup>}
      {isFilled(icon) && <span data-slot="icon">{icon}</span>}
      {isFilled(children) && <span data-slot="label">{children}</span>}
      {input}
      {isFilled(end) && <span data-slot="end">{end}</span>}
      {isFilled(iconEnd) && <span data-slot="icon">{iconEnd}</span>}
      {isFilled(cellsEnd) && <CellGroup>{cellsEnd}</CellGroup>}
      {isFilled(cover) && <span data-slot="cover">{cover}</span>}
    </span>
  )
}

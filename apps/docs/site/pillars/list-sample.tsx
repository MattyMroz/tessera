'use client'

import { LIST_POPUP, ListRow, useListPill } from '@mattymroz/tessera/menu'
import type { ReactNode } from 'react'

const ROW = '[data-recipe="row"]'

export type ListSampleRow = { readonly name: string; readonly icon?: ReactNode; readonly trail?: string }

export function ListSample({ label, rows }: { readonly label: string; readonly rows: readonly ListSampleRow[] }) {
  const { container, pill } = useListPill(ROW)
  return (
    <div {...LIST_POPUP} ref={container} role="group" aria-label={label}>
      {pill}
      {rows.map(({ name, icon, trail }) => (
        <div key={name} data-recipe="row">
          <ListRow icon={icon} trail={trail} label={<span data-slot="label">{name}</span>} />
        </div>
      ))}
    </div>
  )
}

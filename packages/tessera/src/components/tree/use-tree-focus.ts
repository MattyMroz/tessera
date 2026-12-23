import { useState } from 'react'
import { useRowFocus, type RowFocus } from '../../behavior/row-focus'
import { findSuccessor, type TreeRow } from './tree-rows'

export type TreeFocus = Omit<RowFocus, 'findRow'> & {
  readonly stop: string | undefined
  readonly focusRow: (id: string) => void
}

export function useTreeFocus(rows: readonly TreeRow[], chosen: string | null): TreeFocus {
  const [last, setLast] = useState<string>()
  const usable = rows.filter(({ item }) => !item.disabled)
  const find = (wanted: string | null | undefined): string | undefined => usable.find(({ id }) => id === wanted)?.id
  const { attach, findRow, enter, leave } = useRowFocus(usable, {
    findNext: (before, gone) => findSuccessor(before, usable, gone),
    focusIn: (row) => row.focus(),
  })
  return {
    stop: find(last) ?? find(chosen) ?? usable[0]?.id,
    attach,
    enter(id, event) {
      setLast(id)
      enter(id, event)
    },
    leave,
    focusRow: (id) => findRow(id)?.focus(),
  }
}

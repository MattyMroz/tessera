import { useLayoutEffect, useRef, useState, type FocusEvent } from 'react'
import { markOpenRow, unmarkOpenRow } from '../../behavior/open-row'
import { findSuccessor, type TreeRow } from './tree-rows'

export type TreeFocus = {
  readonly stop: string | undefined
  readonly attach: (id: string, row: HTMLElement | null) => void
  readonly enter: (id: string, event: FocusEvent<HTMLElement>) => void
  readonly leave: (event: FocusEvent<HTMLElement>) => void
  readonly focusRow: (id: string) => void
}

export function useTreeFocus(rows: readonly TreeRow[], chosen: string | null): TreeFocus {
  const [last, setLast] = useState<string>()
  const usable = rows.filter(({ item }) => !item.disabled)
  const elements = useRef(new Map<string, HTMLElement>())
  const seen = useRef(usable)
  const inside = useRef<string>(undefined)
  const find = (wanted: string | null | undefined): string | undefined => usable.find(({ id }) => id === wanted)?.id

  useLayoutEffect(() => {
    const before = seen.current
    const gone = inside.current
    seen.current = usable
    if (gone === undefined || find(gone) !== undefined) return
    inside.current = undefined
    elements.current.get(findSuccessor(before, usable, gone) ?? '')?.focus()
  })

  return {
    stop: find(last) ?? find(chosen) ?? usable[0]?.id,
    attach(id, row) {
      if (row) elements.current.set(id, row)
      else elements.current.delete(id)
    },
    enter(id, event) {
      setLast(id)
      inside.current = id
      markOpenRow(event)
    },
    leave(event) {
      inside.current = undefined
      unmarkOpenRow(event)
    },
    focusRow: (id) => elements.current.get(id)?.focus(),
  }
}

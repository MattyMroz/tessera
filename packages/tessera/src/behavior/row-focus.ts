import { useLayoutEffect, useRef, type FocusEvent } from 'react'
import { listControls } from './things'

type Named = { readonly id: string }

type Rules<Row extends Named> = {
  readonly findNext: (before: readonly Row[], gone: string) => string | undefined
  readonly focusIn: (row: HTMLElement, control: number) => void
}

export type RowFocus = {
  readonly attach: (id: string, row: HTMLElement | null) => void
  readonly findRow: (id: string) => HTMLElement | undefined
  readonly enter: (id: string, event: FocusEvent<HTMLElement>) => void
  readonly leave: (event: FocusEvent<HTMLElement>) => void
}

const HAS_OPEN_POPUP = 'data-open'

export function useRowFocus<Row extends Named>(rows: readonly Row[], { findNext, focusIn }: Rules<Row>): RowFocus {
  const elements = useRef(new Map<string, HTMLElement>())
  const seen = useRef(rows)
  const inside = useRef<string>(undefined)
  const control = useRef(0)

  useLayoutEffect(() => {
    const before = seen.current
    const gone = inside.current
    seen.current = rows
    if (gone === undefined || rows.some(({ id }) => id === gone)) return
    inside.current = undefined
    const next = elements.current.get(findNext(before, gone) ?? '')
    if (next) focusIn(next, control.current)
  })

  return {
    attach(id, row) {
      if (row) elements.current.set(id, row)
      else elements.current.delete(id)
    },
    findRow: (id) => elements.current.get(id),
    enter(id, { currentTarget: row, target }) {
      const place = listControls(row).findIndex((each) => each === target)
      inside.current = id
      if (place >= 0) control.current = place
      row.toggleAttribute(HAS_OPEN_POPUP, !row.contains(target))
    },
    leave({ currentTarget: row }) {
      inside.current = undefined
      row.removeAttribute(HAS_OPEN_POPUP)
    },
  }
}

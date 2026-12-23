import { useLayoutEffect, useRef, useState } from 'react'
import { findSuccessor, type TreeRow } from './tree-rows'

export type TreeFocus = {
  readonly stop: string | undefined
  readonly attach: (id: string, element: HTMLElement | null) => void
  readonly enter: (id: string) => void
  readonly leave: () => void
  readonly focusRow: (id: string) => void
}

export function useTreeFocus(rows: readonly TreeRow[], chosen: string | null): TreeFocus {
  const [last, setLast] = useState<string>()
  const elements = useRef(new Map<string, HTMLElement>())
  const isInside = useRef(false)
  const seen = useRef(rows)
  const usable = rows.filter(({ item }) => !item.disabled)
  const find = (id: string | null | undefined): string | undefined => usable.find(({ item }) => item.id === id)?.item.id

  useLayoutEffect(() => {
    const before = seen.current
    seen.current = rows
    if (!isInside.current || last === undefined || usable.some(({ item }) => item.id === last)) return
    const successor = findSuccessor(before, usable, last)
    if (successor === undefined) isInside.current = false
    else elements.current.get(successor)?.focus()
  }, [rows, usable, last])

  return {
    stop: find(last) ?? find(chosen) ?? usable[0]?.item.id,
    attach(id, element) {
      if (element) elements.current.set(id, element)
      else elements.current.delete(id)
    },
    enter(id) {
      isInside.current = true
      setLast(id)
    },
    leave() {
      isInside.current = false
    },
    focusRow: (id) => elements.current.get(id)?.focus(),
  }
}

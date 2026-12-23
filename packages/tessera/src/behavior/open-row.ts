import type { FocusEvent } from 'react'

const HAS_OPEN_POPUP = 'data-open'

export function markOpenRow({ currentTarget: row, target }: FocusEvent<HTMLElement>): void {
  row.toggleAttribute(HAS_OPEN_POPUP, !row.contains(target))
}

export function unmarkOpenRow({ currentTarget: row }: FocusEvent<HTMLElement>): void {
  row.removeAttribute(HAS_OPEN_POPUP)
}

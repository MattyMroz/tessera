import { useSyncExternalStore } from 'react'
import { readToday, type Span } from './calendar-days'
import { holds } from './calendar-sheet'

const CELL = "button[role='gridcell']"
const STOP = `${CELL}[tabindex='0']`
const OFF = "[aria-disabled='true']"

export function readCell(target: EventTarget | null): string | undefined {
  const cell = target instanceof Element ? target.closest<HTMLButtonElement>(CELL) : null
  return cell && !cell.matches(OFF) ? cell.value : undefined
}

export function focusStop(root: Element | null): void {
  root?.querySelector<HTMLElement>(STOP)?.focus()
}

export function showPreview(grid: Element | null, span: Span | undefined): void {
  const cells = grid?.querySelectorAll<HTMLButtonElement>(CELL) ?? []
  for (const cell of cells) cell.toggleAttribute('data-hovering', span !== undefined && holds(span, cell.value))
}

export function useToday(today: string | undefined): string | undefined {
  const here = useSyncExternalStore(neverChanges, () => readToday(new Date()), unknownToday)
  return today ?? here
}

function neverChanges(): () => void {
  return () => undefined
}

function unknownToday(): undefined {
  return undefined
}

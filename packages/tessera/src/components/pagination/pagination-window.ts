// ── Constants ─────────────────────────────────────────────────────────────────

const WIDE_CELLS = 7
const NARROW_CELLS = 5
const FIRST = 1

// ── Types ─────────────────────────────────────────────────────────────────────

export type PageGap = 'before' | 'after'

export type PageCell = number | PageGap

export type PageRoom = 'wide' | 'narrow'

export type PlacedCell = { readonly cell: PageCell; readonly room?: PageRoom }

// ── Windows ───────────────────────────────────────────────────────────────────

function run(from: number, to: number): number[] {
  return Array.from({ length: Math.max(0, to - from + 1) }, (_, index) => from + index)
}

export function clampPage(page: number, count: number): number {
  return Math.min(Math.max(FIRST, Math.round(page)), Math.max(FIRST, count))
}

export function pageWindow(page: number, count: number, cells: number): PageCell[] {
  if (count <= cells) return run(FIRST, count)
  const reach = cells - 2
  const side = (cells - NARROW_CELLS) / 2
  if (page <= reach - side) return [...run(FIRST, reach), 'after', count]
  if (page > count - reach + side) return [FIRST, 'before', ...run(count - reach + 1, count)]
  return [FIRST, 'before', ...run(page - side, page + side), 'after', count]
}

function rankOf(cell: PageCell): number {
  if (cell === 'before') return FIRST + 0.5
  return cell === 'after' ? Number.POSITIVE_INFINITY : cell
}

export function placedCells(page: number, count: number): PlacedCell[] {
  const wide = pageWindow(page, count, WIDE_CELLS)
  const narrow = pageWindow(page, count, NARROW_CELLS)
  const last = wide.at(-1)
  const every = [...new Set([...wide, ...narrow])].filter((cell) => cell !== last).sort((a, b) => rankOf(a) - rankOf(b))
  return [...every, ...(last === undefined ? [] : [last])].map((cell) => {
    if (!narrow.includes(cell)) return { cell, room: 'wide' }
    return wide.includes(cell) ? { cell } : { cell, room: 'narrow' }
  })
}

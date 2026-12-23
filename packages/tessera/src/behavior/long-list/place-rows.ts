export const ROW_KINDS = ['line', 'lines', 'bar', 'title'] as const

export type RowKind = (typeof ROW_KINDS)[number]

export type RowCount = number | readonly RowKind[]

export type RowSizes = Readonly<Record<Exclude<RowKind, 'title'> | 'near' | 'seam', number>>

export type Shown = { readonly first: number; readonly last: number }

export type PlacedRow = { readonly index: number; readonly room: number }

export function countRows(count: RowCount): number {
  return typeof count === 'number' ? count : count.length
}

export function placeRows(count: RowCount, sizes: RowSizes): readonly number[] {
  if (typeof count === 'number') return Array.from({ length: count + 1 }, (_, index) => index * (sizes.line + sizes.seam))
  let end = 0
  const starts = count.map((kind, index) => {
    const start = end
    end += sizes.seam + (kind === 'title' ? sizes.line + (index > 0 ? sizes.near : 0) : sizes[kind])
    return start
  })
  return [...starts, end]
}

export function findRow(starts: readonly number[], at: number): number {
  let [low, high] = [0, Math.max(0, starts.length - 2)]
  while (low < high) {
    const middle = Math.ceil((low + high) / 2)
    if ((starts[middle] ?? 0) <= at) low = middle
    else high = middle - 1
  }
  return low
}

export function findShown(count: RowCount, starts: readonly number[], from: number, to: number): Shown {
  let first = findRow(starts, from)
  while (first > 0 && typeof count !== 'number' && count[first] === 'title') first -= 1
  return { first, last: findRow(starts, to) }
}

export function listRows(count: RowCount, starts: readonly number[], shown: Shown, kept: number | undefined): readonly PlacedRow[] {
  const last = Math.min(shown.last, countRows(count) - 1)
  const first = Math.min(shown.first, Math.max(0, last))
  const window = Array.from({ length: Math.max(0, last - first + 1) }, (_, order) => first + order)
  const isAway = kept !== undefined && kept < countRows(count) && (kept < first || kept > last)
  const indexes = isAway ? [...window, kept].toSorted((one, other) => one - other) : window
  return indexes.map((index, order) => ({ index, room: (starts[index] ?? 0) - (starts[order === 0 ? 0 : (indexes[order - 1] ?? 0) + 1] ?? 0) }))
}

type RowColumnWidth = 'hug' | 'fill' | number

export type RowColumns = readonly RowColumnWidth[]

const NAMED = { hug: 'max-content', fill: 'minmax(var(--ts-layout-tile), 1fr)' } as const
const LIST = 'initial'

export function writeRowColumns(columns: RowColumns | undefined): string {
  if (!columns) return LIST
  const widths = columns.map((column) => (typeof column === 'number' ? `minmax(var(--ts-size-label-min), ${column}fr)` : NAMED[column]))
  return [...widths, NAMED.hug].join(' ')
}

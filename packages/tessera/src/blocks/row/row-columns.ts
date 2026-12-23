type RowColumnWidth = 'hug' | 'fill' | number

export type RowColumns = readonly RowColumnWidth[]

const NAMED = { hug: 'max-content', fill: 'minmax(var(--ts-layout-tile), 1fr)' } as const

export function writeRowColumns(columns: RowColumns): string {
  return columns.map((column) => (typeof column === 'number' ? `minmax(var(--ts-size-label-min), ${column}fr)` : NAMED[column])).join(' ')
}

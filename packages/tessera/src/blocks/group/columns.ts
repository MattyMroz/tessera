type Column = 'hug' | 'fill' | number

export type Columns = number | 'fit' | 'pairs' | readonly Column[]

const FILL = 'minmax(0, 1fr)'
const HUG = 'max-content'

function writeColumn(column: Column): string {
  if (column === 'hug') return HUG
  return column === 'fill' ? FILL : `minmax(0, ${column}fr)`
}

export function writeColumns(columns: Columns): string {
  if (columns === 'fit') return `repeat(auto-fit, minmax(min(var(--ts-layout-tile), 100%), 1fr))`
  if (columns === 'pairs') return `${HUG} ${FILL}`
  return typeof columns === 'number' ? `repeat(${columns}, ${FILL})` : columns.map(writeColumn).join(' ')
}

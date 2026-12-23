import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

export type Row = { readonly line: number; readonly cells: readonly string[] }

export type Table = {
  readonly section: string
  readonly rule: string
  readonly columns: readonly string[]
  readonly rows: readonly Row[]
}

const SPECIFICATION = resolve(import.meta.dirname, '../../../docs/specification.md')
const HEADING = /^#+ (.+)$/
const RULE = /^- \*\*([A-Z]\d+)\./
const DIVIDER = /^[\s:-]+$/

export function readSpecification(): string {
  return readFileSync(SPECIFICATION, 'utf8')
}

export function readTables(text: string): Table[] {
  const tables: (Table & { readonly rows: Row[] })[] = []
  let section = ''
  let rule = ''
  let inside = false
  for (const [index, line] of text.split('\n').entries()) {
    const heading = HEADING.exec(line)?.[1]
    if (heading !== undefined) rule = ''
    section = heading ?? section
    rule = RULE.exec(line)?.[1] ?? rule
    const cells = cellsOf(line)
    if (cells.length > 0 && !inside) tables.push({ section, rule, columns: cells, rows: [] })
    else if (cells.some((cell) => !DIVIDER.test(cell))) tables.at(-1)?.rows.push({ line: index + 1, cells })
    inside = cells.length > 0
  }
  return tables
}

export function findTable(tables: readonly Table[], column: string, isRight: (table: Table) => boolean = () => true): Table {
  const found = tables.filter((table) => table.columns.includes(column) && isRight(table))
  const [table] = found
  if (!table || found.length > 1) throw new Error(`The specification has ${found.length} tables with the column "${column}"`)
  return table
}

export function readRule(text: string, rule: string): string {
  const found = text.split('\n').find((line) => RULE.exec(line)?.[1] === rule)
  if (found === undefined) throw new Error(`The specification has no rule ${rule}`)
  return found
}

export function namesIn(text: string): string[] {
  return [...text.matchAll(/`([^`]+)`/g)].flatMap(([, name]) => name ?? [])
}

function cellsOf(line: string): string[] {
  return line.startsWith('|')
    ? line
        .split('|')
        .slice(1, -1)
        .map((cell) => cell.trim())
    : []
}

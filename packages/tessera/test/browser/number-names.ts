import { readTables, type Table } from '../specification'

export type PillarTable = Table & { readonly pillar: string }

export type NameOfVariable = (symbol: string, pillar: string) => string

const PILLAR = /\(`(\w+)`\)$/
const NAME = /^`([\w-]+)`$/
const LINE = /^linia `([\w-]+)`$/
const LETTER = /^([a-z])(?:$| = )/i
const SYMBOLS: Readonly<Record<string, string>> = { S: 'side', k: 'part' }

export function readPillarTables(text: string): PillarTable[] {
  return readTables(text).flatMap((table) => {
    const pillar = PILLAR.exec(table.section)?.[1]
    return pillar === undefined ? [] : [{ ...table, pillar }]
  })
}

export function nameIn(cell = ''): string | undefined {
  return NAME.exec(cell)?.[1] ?? SYMBOLS[cell]
}

export function variableOf(pillar: string, name: string): string {
  return `--ts-${pillar}-${name}`
}

export function readNames(tables: readonly PillarTable[]): NameOfVariable {
  const owners = new Map<string, Set<string>>()
  const letters = new Map<string, string>()
  for (const { pillar, columns, rows } of tables) {
    for (const { cells } of rows) {
      const name = nameIn(cells[0])
      if (name === undefined) continue
      owners.set(name, (owners.get(name) ?? new Set()).add(pillar))
      for (const text of [cells[0], cells[columns.indexOf('Wzór')]]) {
        const letter = LETTER.exec(text ?? '')?.[1]
        if (letter !== undefined) letters.set(letter, variableOf(pillar, name))
      }
    }
  }
  return (symbol, pillar) => {
    const role = LINE.exec(symbol)?.[1]
    if (role !== undefined) return variableOf('type', `${role}-line`)
    const name = nameIn(symbol) ?? ''
    const known = owners.get(name) ?? new Set()
    const [owner, another] = known.has(pillar) ? [pillar] : known
    const variable = letters.get(symbol) ?? (owner === undefined || another !== undefined ? undefined : variableOf(owner, name))
    if (variable === undefined) throw new Error(`${symbol} is a name in ${known.size} pillars`)
    return owner === 'type' ? `${variable}-size` : variable
  }
}

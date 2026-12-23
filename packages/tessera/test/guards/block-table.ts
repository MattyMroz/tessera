import { findTable, namesIn, readRule, readTables, type Table } from '../specification'

export type Kind = 'flag' | 'number' | 'text' | 'list'

export type Domain = {
  readonly literals: ReadonlySet<string>
  readonly items: ReadonlySet<string>
  readonly kinds: ReadonlySet<Kind>
}

export type Block = {
  readonly name: string
  readonly places: ReadonlySet<string>
  readonly axes: ReadonlyMap<string, Domain>
}

const AXIS = /^((?:`[\w-]+`(?:, )?)+)(?:: (.+))?$/
const REFERENCE = /^nazwa z ([A-Z]\d+(?: albo [A-Z]\d+)*)$/
const LITERAL = /^[a-z]+$|^\d$/
const LIST_OF = /\blista z /

const POLISH: Readonly<Record<string, readonly Kind[]>> = {
  liczba: ['number'],
  udziałów: ['number'],
  '0–1': ['number'],
  lista: ['list'],
  napisy: ['list', 'text'],
  język: ['text'],
  barwa: ['text'],
  kolor: ['text'],
}

const FILLERS: ReadonlySet<string> = new Set(['albo', 'i', 'z', 'nazwa', 'B6', 'własny', 'danych', 'wierszy', 'na', 'które', 'rezerwuje', 'miejsce'])

export function readBlocks(text: string): Block[] {
  const tables = readTables(text)
  const { rows } = findTable(tables, 'Osie i wartości')
  const placesOf = new Map(rows.map(({ cells }) => [namesIn(cells[0] ?? '')[0] ?? '', cells[1] ?? '']))
  return rows.map(({ cells, line }) => {
    const [name = ''] = namesIn(cells[0] ?? '')
    const axes = (cells[2] ?? '').split(';').filter(Boolean)
    return {
      name,
      places: readPlaces(cells[1] ?? '', placesOf),
      axes: new Map(axes.flatMap((axis) => readAxis(axis.trim(), text, tables, `docs/specification.md:${line} ${name}`))),
    }
  })
}

function readPlaces(cell: string, placesOf: ReadonlyMap<string, string>): Set<string> {
  const [like, base] = /jak `(\w+)`/.exec(cell) ?? []
  const own = namesIn(like === undefined ? cell : cell.replace(like, ''))
  return new Set([...(base === undefined ? [] : readPlaces(placesOf.get(base) ?? '', placesOf)), ...own])
}

function readAxis(axis: string, text: string, tables: readonly Table[], at: string): (readonly [string, Domain])[] {
  const [, names, values] = AXIS.exec(axis) ?? []
  if (names === undefined) throw new Error(`${at}: "${axis}" is not an axis this test can read`)
  const domain = values === undefined ? domainOf([], [], ['flag']) : readValues(values, text, tables, `${at}, ${names}`)
  return namesIn(names).map((name) => [name, domain])
}

function readValues(values: string, text: string, tables: readonly Table[], at: string): Domain {
  const referred = readReference(values, text, tables)
  if (referred) return domainOf(referred, [], [])
  const words = values.split(/[\s,]+/)
  const literals = words.filter((word) => LITERAL.test(word) && !POLISH[word] && !FILLERS.has(word))
  const unknown = words.filter((word) => !literals.includes(word) && !POLISH[word] && !FILLERS.has(word))
  if (unknown.length > 0) throw new Error(`${at}: this test does not know the words ${unknown.join(', ')}`)
  const [before = '', inside = ''] = values.split(LIST_OF)
  const isInside = (literal: string): boolean => inside.split(/[\s,]+/).includes(literal) && !before.split(/[\s,]+/).includes(literal)
  return domainOf(literals.filter((literal) => !isInside(literal)), literals.filter(isInside), words.flatMap((word) => POLISH[word] ?? []))
}

function readReference(values: string, text: string, tables: readonly Table[]): readonly string[] | undefined {
  if (values === 'stopień z R1') return namesIn(sentenceWith(readRule(text, 'R1'), 'stopnie:'))
  if (values === 'nazwa progu') return readThresholdNames(text)
  const rules = REFERENCE.exec(values)?.[1]?.split(' albo ')
  return rules && tables.filter(({ rule }) => rules.includes(rule)).flatMap(({ rows }) => rows.flatMap(({ cells }) => namesIn(cells[0] ?? '')))
}

export function readThresholdNames(text: string): string[] {
  return namesIn(sentenceWith(readRule(text, 'U2'), 'Progi to'))
}

function sentenceWith(rule: string, words: string): string {
  return rule.split('. ').find((sentence) => sentence.includes(words)) ?? ''
}

function domainOf(literals: readonly string[], items: readonly string[], kinds: readonly Kind[]): Domain {
  return { literals: new Set(literals), items: new Set(items), kinds: new Set(kinds) }
}

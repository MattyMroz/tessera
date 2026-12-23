import { findTable, namesIn, readTables } from '../specification'
import { readSheet } from './css'
import type { Source } from './sources'

type Need = 'required' | 'optional' | 'forbidden'

export type FolderRules = Readonly<Record<string, ReadonlyMap<string, Need>>>

const COLUMN_OF_FLOOR = { pillars: 'Filar', blocks: 'Klocek', components: 'Element' } as const
const PLACEHOLDER = '<nazwa>'
const FOLDER_NAME = /^[a-z]+(?:-[a-z]+)*$/
const HELPER = /^[a-z]+(?:-[a-z]+)*(?:\.test)?\.tsx?$/
const DRAWER = /^(?:utils|helpers|lib|common)(?:\.|$)/
const IMPORT = /^@import ['"]([^'"]+)['"]$/
const IMPORT_ORDER = [/^\.\/layers\.css$/, /^@fontsource/, /^\.\/pillars\//, /^\.\/blocks\//]

export function readFolderRules(text: string): FolderRules {
  const { columns, rows } = findTable(readTables(text), 'Plik')
  return Object.fromEntries(
    Object.entries(COLUMN_OF_FLOOR).map(([floor, column]) => {
      const needs = rows.map(({ cells }) => [namesIn(cells[0] ?? '')[0]?.replace(PLACEHOLDER, '') ?? '', needIn(cells[columns.indexOf(column)])] as const)
      return [floor, new Map(needs)]
    }),
  )
}

export function findFolderProblems(paths: readonly string[], rules: FolderRules, later: readonly string[]): string[] {
  const missing = Object.entries(rules).flatMap(([floor, needs]) => {
    const required = [...needs].flatMap(([ending, need]) => (need === 'required' ? [ending] : []))
    const wanted = foldersOn(floor, paths).flatMap((name) => required.map((ending) => `${floor}/${name}/${name}${ending}`))
    return wanted.filter((path) => !paths.includes(path))
  })
  return [
    ...paths.flatMap((path) => judgePath(path, rules)),
    ...missing.filter((path) => !later.includes(path)).map((path) => `${path}: this file is missing`),
    ...later.filter((path) => !missing.includes(path)).map((path) => `${path}: this file is written, so take it off the list of later files`),
  ]
}

export function findImportProblems(entry: Source, stylesheets: readonly string[]): string[] {
  const { statements, declarations, preludes } = readSheet(entry)
  const imports = statements.flatMap(({ text }) => IMPORT.exec(text)?.[1] ?? [])
  const ranks = imports.map((path) => IMPORT_ORDER.findIndex((pattern) => pattern.test(path)))
  const isOrdered = ranks[0] === 0 && ranks.every((rank, index) => rank >= (ranks[index - 1] ?? 0))
  const wanted = stylesheets.map((path) => `./${path}`)
  const strange = imports.filter((path) => path.startsWith('./') && path !== './layers.css' && !wanted.includes(path))
  return [
    ...(imports.length === statements.length + declarations.length + preludes.length ? [] : ['the entry of the styles has something besides imports']),
    ...(isOrdered ? [] : ['the imports do not go from the layers through the fonts and the pillars to the blocks']),
    ...wanted.filter((path) => !imports.includes(path)).map((path) => `${path}: nothing imports this stylesheet`),
    ...strange.map((path) => `${path}: this import has no stylesheet on the disk`),
    ...imports.filter((path, index) => imports.indexOf(path) !== index).map((path) => `${path}: this import stands twice`),
  ]
}

export function findUnknownFolders(paths: readonly string[], pillars: readonly string[], blocks: readonly string[]): string[] {
  const built = foldersOn('pillars', paths)
  const strange = [...built.filter((name) => !pillars.includes(name)).map((name) => `pillars/${name}`), ...foldersOn('blocks', paths).filter((name) => !blocks.includes(name)).map((name) => `blocks/${name}`)]
  return [
    ...pillars.filter((name) => !built.includes(name)).map((name) => `pillars/${name}: the specification has this pillar, the disk does not`),
    ...strange.map((path) => `${path}: the specification does not know this folder`),
  ]
}

function foldersOn(floor: string, paths: readonly string[]): string[] {
  const names = paths.flatMap((path) => {
    const [first, name, ...rest] = path.split('/')
    return first === floor && name !== undefined && rest.length > 0 ? [name] : []
  })
  return [...new Set(names)]
}

function needIn(cell = ''): Need {
  if (cell === 'nie istnieje') return 'forbidden'
  return cell.includes('gdy jest') ? 'optional' : 'required'
}

function judgePath(path: string, rules: FolderRules): string[] {
  const parts = path.split('/')
  const [floor = '', folder = '', file = ''] = parts
  const needs = rules[floor]
  if (parts.some((part) => DRAWER.test(part))) return [`${path}: a file and a folder are named after what they do`]
  if (!needs) return []
  if (parts.length !== 3 || !FOLDER_NAME.test(folder)) return [`${path}: this file does not stand in ${floor}/<name>/`]
  const [ending, need] = [...needs].filter(([one]) => file.endsWith(one)).toSorted(([first], [second]) => second.length - first.length)[0] ?? []
  if (need === 'forbidden') return [`${path}: the table has no ${ending} here`]
  const isKnown = file === `${folder}${ending}` || (floor !== 'pillars' && HELPER.test(file))
  return isKnown ? [] : [`${path}: the table does not know this file`]
}

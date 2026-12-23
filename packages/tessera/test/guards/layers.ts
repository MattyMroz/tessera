import { readSheet } from './css'
import type { Source } from './sources'

const STYLES = /\.css$/
const RIGHT_PLACE = /^(?:tessera|layers)\.css$|^(?:pillars|blocks)\/([\w-]+)\/\1\.css$/
const LAYER_OF_FLOOR: Readonly<Record<string, string>> = { pillars: '@layer tessera.pillars', blocks: '@layer tessera.blocks' }
const REGISTRATION = /^@property --ts-/
const LAYER_ORDER = '@layer tessera.pillars, tessera.blocks'

export function findStrayStyles(sources: readonly Source[]): string[] {
  return sources.filter(({ path }) => STYLES.test(path) && !RIGHT_PLACE.test(path)).map(({ path }) => `${path}: a stylesheet lives only in pillars/<name>/<name>.css and blocks/<name>/<name>.css`)
}

export function findWrongOrder(source: Source): string[] {
  const { statements, preludes, declarations } = readSheet(source)
  const [order, ...rest] = [...statements, ...preludes].map(({ text }) => text)
  return order === LAYER_ORDER && rest.length + declarations.length === 0 ? [] : [`${source.path}: this file says only "${LAYER_ORDER}"`]
}

export function findWrongLayers(source: Source): string[] {
  const floor = source.path.split('/')[0] ?? ''
  const layer = LAYER_OF_FLOOR[floor]
  const { preludes, statements, declarations } = readSheet(source)
  const isAllowed = (text: string): boolean => text === layer || (floor === 'pillars' && REGISTRATION.test(text))
  return [...preludes, ...statements]
    .filter(({ text, around }) => (around.length === 0 ? !isAllowed(text) : text.startsWith('@layer')))
    .map(({ line, text }) => `${source.path}:${line}: "${text}" stands outside ${layer}`)
    .concat(declarations.filter(({ around }) => around.length === 0).map(({ line, property }) => `${source.path}:${line}: ${property} stands outside ${layer}`))
}

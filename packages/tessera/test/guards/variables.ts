import { readSheet } from './css'
import { lineAt, type Source } from './sources'

type Use = { readonly path: string; readonly line: number; readonly name: string }

const STYLES = /\.css$/
const IN_PILLARS = /^pillars\/([\w-]+)\//
const REGISTERED = /^@property (--[\w-]+)$/
const IN_STYLES = /var\(\s*(--[\w-]+)/g
const IN_CODE = /var\(\s*(--[\w-]+)|['"`](--ts-[\w-]+)['"`]/g
const PRIVATE = /^--_/
const OF_THE_PLACE = /^--ts-(?:place|own)-/

export function findUndefinedVariables(sources: readonly Source[], written: ReadonlySet<string>): string[] {
  const styles = sources.filter(({ path }) => STYLES.test(path))
  const own = new Map(styles.map((source) => [source.path, new Set(declaredIn(source))]))
  const known = new Set(styles.filter(({ path }) => IN_PILLARS.test(path)).flatMap(declaredIn))
  return sources
    .flatMap(usesIn)
    .filter(({ path, name }) => !(own.get(path)?.has(name) || written.has(name) || (known.has(name) && !PRIVATE.test(name))))
    .map(({ path, line, name }) => `${path}:${line}: ${name} is used, but ${PRIVATE.test(name) ? 'this file does not declare it' : 'no pillar declares it'}`)
}

export function findSharedVariables(sources: readonly Source[]): string[] {
  const owners = new Map<string, Set<string>>()
  for (const source of sources.filter(({ path }) => STYLES.test(path))) {
    for (const name of declaredIn(source)) if (!PRIVATE.test(name)) owners.set(name, (owners.get(name) ?? new Set()).add(source.path))
  }
  return [...owners].flatMap(([name, paths]) => {
    const pillars = [...paths].flatMap((path) => IN_PILLARS.exec(path)?.[1] ?? [])
    const isOfThePlace = OF_THE_PLACE.test(name)
    const strangers = isOfThePlace ? [] : [...paths].filter((path) => !name.startsWith(`--ts-${IN_PILLARS.exec(path)?.[1]}-`))
    return [
      ...(pillars.length === 1 ? [] : [`${name} is declared in ${pillars.length} pillars: ${pillars.join(', ')}`]),
      ...strangers.map((path) => `${name} is declared in ${path}, which is not its pillar`),
    ]
  })
}

function declaredIn(source: Source): string[] {
  const { declarations, preludes } = readSheet(source)
  return [...declarations.map(({ property }) => property).filter((property) => property.startsWith('--')), ...preludes.flatMap(({ text }) => REGISTERED.exec(text)?.[1] ?? [])]
}

function usesIn({ path, text }: Source): Use[] {
  const pattern = STYLES.test(path) ? IN_STYLES : IN_CODE
  return [...text.matchAll(pattern)].map((found) => ({ path, line: lineAt(text, found.index), name: found[1] ?? found[2] ?? '' }))
}

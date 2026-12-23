import { readContract } from '../browser/number-claims'
import { readSheet } from './css'
import type { Source } from './sources'

const IN_PILLARS = /^pillars\/([\w-]+)\/[\w-]+\.css$/

export function findPillarsWithoutRows(sources: readonly Source[], specification: string): string[] {
  const described = new Set(readContract(specification).claims.map(({ variable }) => variable))
  return sources.flatMap((source) => {
    const pillar = IN_PILLARS.exec(source.path)?.[1]
    if (pillar === undefined) return []
    const names = readSheet(source).declarations.map(({ property }) => property)
    const own = new Set(names.filter((name) => name.startsWith(`--ts-${pillar}-`)))
    return [...own].filter((name) => !described.has(name)).map((name) => `${name}: no table of the specification has a row for it`)
  })
}

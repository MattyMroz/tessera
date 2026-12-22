import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { PILLAR_NAMES, type PillarName } from './pillars'

const FOLDER = resolve(process.cwd(), '../../packages/tessera/src/pillars')

function cssOf(pillar: PillarName): string {
  return readFileSync(resolve(FOLDER, `${pillar}.css`), 'utf8')
}

export function outputsOf(pillar: PillarName): readonly string[] {
  const declared = [...cssOf(pillar).matchAll(new RegExp(`(--ts-${pillar}-[a-z0-9-]+):`, 'g'))]
  return [...new Set(declared.map(([, name = '']) => name))]
}

export function pillarsReadBy(pillar: PillarName): readonly PillarName[] {
  const css = cssOf(pillar)
  return PILLAR_NAMES.filter((name) => name !== pillar && css.includes(`var(--ts-${name}-`))
}

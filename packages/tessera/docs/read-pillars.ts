import { existsSync, readFileSync } from 'node:fs'
import type { PillarDoc } from '../src/doc.ts'
import type { PillarApi } from './api.ts'
import type { Described } from './describe-element.ts'
import { loadDoc } from './load-doc.ts'

const PILLAR = /^@import '\.\/pillars\/([a-z]+)\//gm

export async function readPillars(source: string): Promise<readonly Described<PillarApi | undefined>[]> {
  const entry = `${source}/tessera.css`
  const names = existsSync(entry) ? [...readFileSync(entry, 'utf8').matchAll(PILLAR)].flatMap(([, name]) => name ?? []) : []
  return Promise.all(names.map((name) => readPillar(source, name)))
}

async function readPillar(source: string, name: string): Promise<Described<PillarApi | undefined>> {
  const base = `${source}/pillars/${name}/${name}`
  const doc = await loadDoc(`${base}.doc.ts`)
  if (!isPillarDoc(doc)) return { result: undefined, problems: [`${name}: no document. Export doc, typed PillarDoc, from ${name}.doc.ts.`] }
  return { result: { name, ...doc, values: listValues(name, readFileSync(`${base}.css`, 'utf8')) }, problems: [] }
}

function listValues(name: string, styles: string): readonly string[] {
  const declared = new RegExp(`^\\s*(--ts-${name}-[\\w-]+):`, 'gm')
  return [...new Set([...styles.matchAll(declared)].flatMap(([, value]) => value ?? []))]
}

function isPillarDoc(doc: unknown): doc is PillarDoc {
  return typeof doc === 'object' && doc !== null && 'right' in doc
}

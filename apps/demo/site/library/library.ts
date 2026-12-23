import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type { Api, BlockApi, ElementApi, PillarApi } from '../../../../packages/tessera/docs/api'

const FILE = resolve(process.cwd(), '../../packages/tessera/dist/docs/api.json')

export const LIBRARY: Api = readLibrary()

export function findElement(name: string): ElementApi {
  return find('element', LIBRARY.elements, name)
}

export function findBlock(name: string): BlockApi {
  return find('block', LIBRARY.blocks, name)
}

export function findPillar(name: string): PillarApi {
  return find('pillar', LIBRARY.pillars, name)
}

function find<Thing extends { readonly name: string }>(kind: string, things: readonly Thing[], name: string): Thing {
  const found = things.find((thing) => thing.name === name)
  if (!found) throw new Error(`The library has no ${kind} ${name}`)
  return found
}

function readLibrary(): Api {
  const written: unknown = JSON.parse(readFileSync(FILE, 'utf8'))
  if (!isApi(written)) throw new Error(`${FILE} is not the document of the library. Build the package first.`)
  return written
}

function isApi(written: unknown): written is Api {
  return typeof written === 'object' && written !== null && ['elements', 'blocks', 'pillars'].every((floor) => floor in written)
}

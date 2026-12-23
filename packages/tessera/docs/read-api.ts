import { existsSync, readdirSync } from 'node:fs'
import type { BlockDoc, ElementDoc } from '../src/doc.ts'
import type { Api, BlockApi, ElementApi } from './api.ts'
import { withCode, type Code, type Library } from './code.ts'
import { describeElement, type Described } from './describe-element.ts'
import { loadDoc } from './load-doc.ts'
import { readBlock } from './read-block.ts'
import { readElement } from './read-element.ts'
import { readPillars } from './read-pillars.ts'

type Thing = {
  readonly name: string
  readonly entry: string
  readonly demo: string | undefined
  readonly doc: unknown
}

export async function readApi(library: Library): Promise<Api> {
  const [elements, blocks, pillars] = await Promise.all([listThings(library, 'components'), listThings(library, 'blocks'), readPillars(library.source)])
  const entries = [...elements, ...blocks].map(({ entry }) => entry)
  const { result, problems } = withCode(library, entries, (code) => {
    const described = elements.map((element) => describe(code, element))
    return {
      result: {
        elements: described.flatMap((element) => element.result ?? []),
        blocks: blocks.map((block) => describeBlock(code, block)),
        pillars: pillars.flatMap((pillar) => pillar.result ?? []),
      },
      problems: [...described, ...pillars].flatMap((thing) => thing.problems),
    }
  })
  if (problems.length > 0) throw new Error(`The documents do not match the code.\n${problems.map((problem) => `  ${problem}`).join('\n')}`)
  return result
}

async function listThings({ source }: Library, floor: 'components' | 'blocks'): Promise<readonly Thing[]> {
  const folder = `${source}/${floor}`
  const names = existsSync(folder) ? readdirSync(folder).toSorted() : []
  const things = names.map(async (name) => {
    const base = `${folder}/${name}/${name}`
    const demo = existsSync(`${base}.demo.tsx`) ? `${base}.demo.tsx` : undefined
    return { name, entry: `${base}.tsx`, demo, doc: await loadDoc(`${base}.doc.ts`) }
  })
  return (await Promise.all(things)).filter(({ entry }) => existsSync(entry))
}


function describe(code: Code, { name, entry, demo, doc }: Thing): Described<ElementApi | undefined> {
  if (!isElementDoc(doc)) return { result: undefined, problems: [`${name}: no document. Export doc, typed ElementDoc, from ${name}.doc.ts.`] }
  return describeElement(name, doc, readElement(code, entry, demo, doc))
}

function describeBlock(code: Code, { name, entry, doc }: Thing): BlockApi {
  return { name, ...(isBlockDoc(doc) && { summary: doc.summary }), parts: readBlock(code, entry) }
}

function isElementDoc(doc: unknown): doc is ElementDoc {
  return typeof doc === 'object' && doc !== null && 'parts' in doc
}

function isBlockDoc(doc: unknown): doc is BlockDoc {
  return typeof doc === 'object' && doc !== null && 'summary' in doc
}

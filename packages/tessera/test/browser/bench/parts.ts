import { ELEMENTS } from 'tessera:elements'
import type { ElementDoc } from '../../../src/doc'

type Loaders = {
  readonly parts: () => Promise<Readonly<Record<string, unknown>>>
  readonly doc: () => Promise<{ readonly doc: ElementDoc }>
}

export type Elements = Readonly<Record<string, Loaders>>

export type Part = {
  readonly element: string
  readonly name: string
  readonly props: readonly string[]
}

const COMPONENT = /^[A-Z][a-z]/

export const PARTS: ReadonlyMap<unknown, Part> = new Map((await Promise.all(Object.entries(ELEMENTS).map(readParts))).flat())

async function readParts([element, { parts, doc }]: readonly [string, Loaders]): Promise<(readonly [unknown, Part])[]> {
  const [module, { doc: written }] = await Promise.all([parts(), doc()])
  const components = Object.entries(module).filter(([name, part]) => COMPONENT.test(name) && typeof part === 'function')
  return components.map(([name, part]) => [part, { element, name, props: Object.keys(written.parts[name] ?? {}) }] as const)
}

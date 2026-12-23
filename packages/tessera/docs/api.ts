import type { ElementDoc, Example, PillarDoc } from '../src/doc.ts'

export type Need = 'always' | 'sometimes' | 'never'

export type PropFact = {
  readonly name: string
  readonly type: string
  readonly values?: readonly string[]
  readonly required: Need
  readonly default?: string
}

export type PartFact = {
  readonly name: string
  readonly generics?: string
  readonly props: readonly PropFact[]
  readonly takesNative: boolean
}

export type PropApi = PropFact & { readonly text: string }

export type PartApi = Omit<PartFact, 'props'> & { readonly props: readonly PropApi[] }

export type NamedType = {
  readonly name: string
  readonly code: string
}

export type ExampleApi = Example & { readonly code: string }

export type ElementApi = Omit<ElementDoc, 'parts' | 'examples' | 'exceptions'> & {
  readonly name: string
  readonly preview: string
  readonly parts: readonly PartApi[]
  readonly types: readonly NamedType[]
  readonly examples: readonly ExampleApi[]
  readonly blocks: readonly string[]
  readonly elements: readonly string[]
}

export type BlockPartApi = {
  readonly name: string
  readonly places: readonly string[]
  readonly axes: readonly PropFact[]
}

export type BlockApi = {
  readonly name: string
  readonly summary?: string
  readonly parts: readonly BlockPartApi[]
}

export type PillarApi = PillarDoc & {
  readonly name: string
  readonly values: readonly string[]
}

export type Api = {
  readonly elements: readonly ElementApi[]
  readonly blocks: readonly BlockApi[]
  readonly pillars: readonly PillarApi[]
}

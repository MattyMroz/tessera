export const ELEMENT_GROUPS = ['Buttons', 'Tracks', 'Fields', 'Choices', 'Lists', 'Surfaces', 'Layout', 'Content', 'Waiting'] as const

export type ElementGroup = (typeof ELEMENT_GROUPS)[number]

export type PropSentences = Readonly<Record<string, string>>

export type Example = {
  readonly demo: string
  readonly title: string
  readonly text: string
}

export type Shortcut = {
  readonly keys: string
  readonly does: string
}

export type Source = {
  readonly title: string
  readonly url: string
  readonly took: string
}

export type Exception =
  | { readonly what: 'measures'; readonly file: string; readonly reason: string }
  | { readonly what: 'size'; readonly kilobytes: number; readonly reason: string }

export type ElementDoc = {
  readonly title: string
  readonly group: ElementGroup
  readonly summary: string
  readonly inRow: boolean
  readonly parts: Readonly<Record<string, PropSentences>>
  readonly examples: readonly Example[]
  readonly keyboard: readonly Shortcut[]
  readonly sources: readonly Source[]
  readonly exceptions?: readonly Exception[]
}

export type BlockDoc = {
  readonly summary: string
}

export type PillarDoc = {
  readonly title: string
  readonly summary: string
  readonly right: string
  readonly wrong: string
}

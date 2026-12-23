import type { ElementDoc } from '../../../../../../src/doc'

export const doc: ElementDoc = {
  title: 'Text',
  group: 'Content',
  summary: 'A paragraph.',
  inRow: false,
  parts: {
    Text: {
      children: 'The words.',
      as: 'The tag of the root.',
      quiet: 'A softer color for a less important text.',
      id: 'What another element points at to be described by the text.',
    },
  },
  examples: [],
  keyboard: [],
  sources: [],
}

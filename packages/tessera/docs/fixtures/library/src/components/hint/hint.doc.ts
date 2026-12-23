import type { ElementDoc } from '../../../../../../src/doc'

export const doc: ElementDoc = {
  title: 'Hint',
  group: 'Content',
  summary: 'A line of help under a field.',
  inRow: false,
  parts: {
    Hint: {
      children: 'The help.',
      tone: 'Danger says that the value is wrong.',
      level: 'How far the line stands from the edge.',
      head: 'Makes the words stronger.',
    },
  },
  examples: [],
  keyboard: [],
  sources: [],
}

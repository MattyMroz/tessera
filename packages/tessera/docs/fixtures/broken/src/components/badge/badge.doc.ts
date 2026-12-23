import type { ElementDoc } from '../../../../../../src/doc'

export const doc: ElementDoc = {
  title: 'Badge',
  group: 'Content',
  summary: 'A label as high as its line.',
  inRow: true,
  parts: {
    Badge: { children: 'The word.', tone: ' ', colour: 'The color of the sign.' },
    BadgeDot: { tone: 'The color of the dot.' },
  },
  examples: [{ demo: 'Many', title: 'Many', text: 'Several at once.' }],
  keyboard: [],
  sources: [],
}

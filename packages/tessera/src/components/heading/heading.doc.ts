import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Heading',
  group: 'Content',
  summary: 'A title whose level and size are chosen separately.',
  inRow: false,
  parts: {
    Heading: {
      level: 'The place in the outline of the page, from 1 to 6. Readers jump by it.',
      kind: 'The size. Without it the first level is a page title, the second a section and the rest card titles.',
      children: 'The words of the title.',
    },
  },
  examples: [
    { demo: 'Kinds', title: 'Level and size', text: 'A second level can be small and a first level can be the largest line on a website.' },
    { demo: 'Extremes', title: 'Edges', text: 'Long titles break into even lines.' },
  ],
  keyboard: [],
  sources: [{ title: 'Vercel Geist typography', url: 'https://vercel.com/geist/typography', took: 'Tight lines and spacing in large sizes.' }],
}

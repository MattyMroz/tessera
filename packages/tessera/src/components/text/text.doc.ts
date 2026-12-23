import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Text',
  group: 'Content',
  summary: 'A line or a paragraph in one of the roles of the type pillar.',
  inRow: false,
  parts: {
    Text: {
      as: 'The tag to write, a paragraph when nothing is given.',
      kind: 'The role of the text. A text inside a text takes the role around it.',
      quiet: 'Steps back by color, not by size.',
      tone: 'Danger, for a sentence about an error.',
      lines: 'How many lines stay visible; the rest ends with three dots.',
      numeric: 'Gives every digit the same width, for numbers that change or stand in a column.',
      spoken: 'Leaves the text to screen readers only.',
      children: 'The words.',
    },
  },
  examples: [
    { demo: 'Roles', title: 'Roles', text: 'Lead under a page title, body for reading, caption for the small print, code for commands.' },
    { demo: 'Shortened', title: 'Shortened', text: 'Two lines, then three dots.' },
    { demo: 'Extremes', title: 'Edges', text: 'A word without spaces breaks where it has to.' },
  ],
  keyboard: [],
  sources: [
    { title: 'Vercel Geist typography', url: 'https://vercel.com/geist/typography', took: 'A few named roles instead of sizes.' },
    { title: 'Inter dynamic metrics', url: 'https://rsms.me/inter/dynmetrics/', took: 'The letter spacing of every size.' },
  ],
}

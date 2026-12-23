import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Link',
  group: 'Content',
  summary: 'A place to go to, inside a sentence or on its own.',
  inRow: false,
  parts: {
    Link: {
      href: 'The address.',
      quiet: 'Steps back by color; the underline stays.',
      target: 'Where the address opens.',
      children: 'The words that name the place.',
    },
  },
  examples: [
    { demo: 'InText', title: 'In a sentence', text: 'A link takes the size and the weight of the text around it.' },
    { demo: 'Extremes', title: 'Edges', text: 'A long address breaks instead of leaving the page.' },
  ],
  keyboard: [{ keys: 'Enter', does: 'Opens the address.' }],
  sources: [{ title: 'Andreas on underlines', url: 'https://x.com/andreaskruszaki/status/2129160854302323172', took: 'The line stands away from the letters and leaves room for g and y.' }],
}

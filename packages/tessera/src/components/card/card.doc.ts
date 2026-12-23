import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Card',
  group: 'Surfaces',
  summary: 'A plane for things that belong together. Title, content and actions stand on one line.',
  inRow: false,
  parts: {
    Card: {
      as: 'The tag to write, a plain box when nothing is given.',
      title: 'What the card is about.',
      level: 'The level of the title among the headings of the page, 3 when nothing is given.',
      description: 'One or two quiet sentences under the title.',
      action: 'One quiet thing beside the title: a ghost button, an icon alone or a badge. The main button belongs to the actions.',
      actions: 'The buttons at the end, the main one last.',
      media: 'A picture that fills the top of the card.',
      mode: 'Light or dark for this card alone, together with everything inside.',
      accent: 'The accent of everything inside.',
      size: 'The step of every control inside.',
      children: 'The content.',
    },
  },
  examples: [
    { demo: 'WithAction', title: 'An action beside the title', text: 'The words of a quiet button end on the line of the content; an icon stands as far from the side as from the top.' },
    { demo: 'OwnMode', title: 'Its own mode', text: 'Text, fills and shadows follow the mode of the card, not of the page.' },
    { demo: 'Extremes', title: 'Edges', text: 'No title, a title on two lines and words without spaces.' },
  ],
  keyboard: [],
  sources: [
    { title: 'shadcn card', url: 'https://ui.shadcn.com/docs/components/card', took: 'The action in the corner of the header.' },
    { title: 'Haz on the corners of cards', url: 'https://x.com/diegohaz/status/2130820943236730979', took: 'Every corner comes from two numbers.' },
  ],
}

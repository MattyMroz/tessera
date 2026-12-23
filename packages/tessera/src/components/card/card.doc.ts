import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Card',
  group: 'Surfaces',
  summary: 'A plane for things that belong together. Title, content and actions stand on one line.',
  inRow: false,
  parts: {
    Card: {
      as: 'The tag of the content to write, a plain box when nothing is given. With a or button the whole card is one thing to press, so it has no buttons of its own.',
      href: 'Where the card goes when it is an a.',
      disabled: 'Takes a card that is a button out of use.',
      title: 'What the card is about.',
      level: 'The level of the title among the headings of the page, 3 when nothing is given.',
      description: 'One or two quiet sentences under the title.',
      action: 'One button beside the title.',
      actions: 'The buttons at the end, the main one last.',
      media: 'A picture that fills the top of the card.',
      mode: 'Light or dark for this card alone, together with everything inside.',
      accent: 'The accent of everything inside.',
      size: 'The step of every control inside.',
      dir: 'The way this card reads, ltr or rtl, when the page reads the other way.',
      children: 'The content.',
    },
  },
  examples: [
    { demo: 'WithAction', title: 'An action beside the title', text: 'A button with a fill ends on the line of the content; an icon stands as far from the side as from the top.' },
    { demo: 'Pressed', title: 'One thing to press', text: 'A card that is a link or a button lies flat and answers as a whole. Its title is no heading when it is a button.' },
    { demo: 'OwnMode', title: 'Its own mode', text: 'Text, fills and shadows follow the mode of the card, not of the page.' },
    { demo: 'Extremes', title: 'Edges', text: 'No title, a title on two lines and words without spaces.' },
  ],
  keyboard: [],
  sources: [
    { title: 'shadcn card', url: 'https://ui.shadcn.com/docs/components/card', took: 'The action in the corner of the header.' },
    { title: 'Haz on the corners of cards', url: 'https://x.com/diegohaz/status/2130820943236730979', took: 'Every corner comes from two numbers.' },
  ],
}

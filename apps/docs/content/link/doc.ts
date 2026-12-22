import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'link',
  title: 'Link',
  group: 'Actions',
  summary: 'A word that leads to another page. The line stands clear of the letters and follows the link into every row.',
  use: ['A place to go from inside a sentence.', 'A short list of pages, such as a footer.'],
  avoid: ['Something happens on this page: save, delete. Use Button.', 'The main pages of the application. Use Nav.'],
  variants: [
    {
      id: 'A',
      demo: 'Line',
      title: 'Underlined',
      good: ['Everyone sees that it is a link, also without color and on a touch screen.', 'The line is pale until the pointer comes, so it does not cut the text.'],
      bad: ['Many links in one paragraph make it busy.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Draw',
      title: 'Drawn on hover',
      good: ['The line enters from the first letter and leaves by the last one, in every row at once.', 'The text stays clean until you point at it.'],
      bad: ['Nothing says it is a link before the pointer comes, so it needs a place where people expect one.'],
    },
    {
      id: 'C',
      demo: 'Quiet',
      title: 'Quiet',
      good: ['The calmest one, for a footer or a line of small print.', 'The line comes in one frame, so a fast pointer sees no motion.'],
      bad: ['Looks like plain text inside a sentence.'],
    },
    {
      id: 'D',
      demo: 'External',
      title: 'With an arrow',
      good: ['Says that you leave this page before you click.', 'The arrow never falls to the next row without its word.'],
      bad: ['The arrow repeated in every line of a list is noise.'],
    },
  ],
  examples: [
    { demo: 'List', title: 'A list of pages', text: 'The place says that these are links, so the line can wait for the pointer.' },
    { demo: 'Sizes', title: 'In any text', text: 'A link takes the size, the weight and the color of the text around it. The line and the arrow grow with the letters.' },
    { demo: 'OwnRouter', title: 'Your router', text: 'link takes the anchor of your router, the same as in Button and Nav.' },
  ],
  parts: [
    {
      name: 'Link',
      text: 'A native link. It takes every attribute of an anchor except className and style.',
      props: [
        { name: 'href', type: 'string', required: true, text: 'Where it leads.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'The words of the link. They say what you will find there.' },
        { name: 'variant', type: "'line' | 'draw' | 'quiet'", default: "'line'", text: 'When the line is there: always, drawn under the pointer or at once under the pointer.' },
        { name: 'external', type: 'string', text: 'Adds the arrow and opens a new tab. The text is read by a screen reader after the words of the link.' },
        { name: 'link', type: 'ComponentType', default: "'a'", text: 'The anchor of your router.' },
      ],
    },
  ],
  keys: [['Enter', 'Opens the link.']],
  pillars: [
    'Type: the line stands 0.2 em under the letters and is a full pixel thick at every size.',
    'State: the pale line turns dark in one frame. A pressed link fades to half.',
    'Motion: the line is drawn in 350 ms and leaves in 150 ms, with scale alone. An interrupted line goes back the way it came.',
    'Focus: the ring follows the words into every row, only from the keyboard.',
  ],
}

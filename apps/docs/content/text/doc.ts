import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'text',
  title: 'Text',
  group: 'Display',
  summary: 'Text outside a control: you name its role, and the role sets the size, the weight and the color.',
  use: ['A paragraph, a note under a title, a value in a list.', 'The name of a control that has no Field around it.'],
  avoid: ['The title of a page, a section or a card. Use Heading.', 'The label and the error of one field. Use Field.'],
  variants: [
    {
      id: 'A',
      demo: 'Body',
      title: 'Body',
      good: ['Made for whole paragraphs, and takes the color of what it stands on.'],
      bad: ['Does not lead the eye when everything around it is body text too.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Label',
      title: 'Label',
      good: ['One step heavier, and as big as the control beside it.'],
      bad: ['Tiring in a text longer than one line.'],
    },
    {
      id: 'C',
      demo: 'Description',
      title: 'Description',
      good: ['Steps back behind the title or the label above it.'],
      bad: ['Small and gray, so an important fact gets lost in it.'],
    },
    {
      id: 'D',
      demo: 'Problem',
      title: 'Error',
      good: ['Found at once under the thing it talks about.'],
      bad: ['Color is its only sign, so the words have to name the problem.'],
    },
  ],
  examples: [
    { demo: 'Opening', title: 'The first sentence of a page', text: 'The lead variant is a step larger than body text and stands under a display heading.' },
    { demo: 'Numbers', title: 'Numbers in a column', text: 'With numeric every digit has the same width, so the digits stand under each other.' },
    { demo: 'LongPath', title: 'A long path', text: 'A word longer than the line breaks anywhere, so a path never leaves its card.' },
    { demo: 'Shortcut', title: 'A shortcut in a sentence', text: 'The kbd variant only changes the font. Kbd draws the key as a cap.' },
  ],
  parts: [
    {
      name: 'Text',
      text: 'One element of text. It takes every native prop except className and style.',
      props: [
        { name: 'variant', type: "'lead' | 'label' | 'description' | 'error' | 'kbd'", text: 'The role. Without it the text is body text. Lead is the sentence under the title of a page.' },
        { name: 'as', type: "'span' | 'p' | 'div' | 'label'", default: "'span'", text: 'The element to render.' },
        { name: 'htmlFor', type: 'string', text: 'The id of the control it names. Only with as="label".' },
        { name: 'numeric', type: 'boolean', default: 'false', text: 'Digits of equal width.' },
        { name: 'children', type: 'ReactNode', text: 'The text.' },
      ],
    },
  ],
  keys: [],
  pillars: [
    'Type: body is 13/18, description and error are 12/16, kbd is 11/15 in the mono font.',
    'Size: a label takes the text size of the nearest size setting, so it matches its control.',
    'Color: only description and error bring their own color, the rest inherit it.',
    'Shape: the first and the last line on a surface are trimmed to the letters, so the padding looks equal.',
  ],
}

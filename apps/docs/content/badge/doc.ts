import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'badge',
  title: 'Badge',
  group: 'Display',
  summary: 'A short static label for a status or a count, on the same scale of heights as a button.',
  use: ['A status in one or two words: Draft, Live, Failed.', 'A count next to a name: 4 reviews, 128 files.'],
  avoid: ['Something happens after a click. Use Button or Toggle.', 'The message needs a whole sentence. Use Alert.'],
  variants: [
    {
      id: 'A',
      demo: 'Soft',
      title: 'Soft',
      good: ['Quiet enough to repeat in every row of a list.', 'The tone fills the shape, so it reads from a distance.'],
      bad: ['As tall as a button it looks like a soft button. Give it a smaller size.', 'Green and orange words are pale in light mode.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Outline',
      title: 'Outline',
      good: ['Keeps its shape on any background.'],
      bad: ['Many outlines under each other look like a second table.'],
    },
    {
      id: 'C',
      demo: 'Solid',
      title: 'Solid',
      good: ['Seen first, good for one count that waits for you.'],
      bad: ['Several of them compete with the main button.', 'White words are pale on green and orange.'],
    },
    {
      id: 'D',
      demo: 'Ghost',
      title: 'Text alone',
      good: ['The lightest one, for running text and dense tables.'],
      bad: ['Without the dot it looks like ordinary text.'],
    },
  ],
  examples: [
    { demo: 'Statuses', title: 'Statuses in a list', text: 'The word names the status, so nobody has to know what a color means.' },
    { demo: 'Counts', title: 'Counts', text: 'With numeric one digit makes a circle, and longer numbers have digits of equal width.' },
    { demo: 'Sizes', title: 'Sizes', text: 'Without size the badge takes the height of the controls around it.' },
  ],
  parts: [
    {
      name: 'Badge',
      text: 'A span with a label on one line. It takes every native span prop except className and style.',
      props: [
        { name: 'variant', type: "'soft' | 'outline' | 'solid' | 'ghost'", default: "'soft'", text: 'How much the badge stands out.' },
        { name: 'tone', type: "'neutral' | 'accent' | 'danger' | 'success' | 'warning' | 'info'", text: 'What the status means.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height, text and dot together.' },
        { name: 'dot', type: 'boolean', default: 'false', text: 'A dot before the label, in the color of the label.' },
        { name: 'numeric', type: 'boolean', default: 'false', text: 'A count: narrower sides and digits of equal width.' },
        { name: 'children', type: 'ReactNode', text: 'The label. A long one ends with an ellipsis.' },
      ],
    },
  ],
  keys: [],
  pillars: [
    'Size: height, text and side padding come from the same step as a button.',
    'Shape: the corners of a control, so the badge follows the corners setting.',
    'State: the soft fill is the resting fill of a soft button, and a tone fills it by 8 %.',
    'Motion: none, because a badge does not react to the pointer.',
  ],
}

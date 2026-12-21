import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'separator',
  title: 'Separator',
  group: 'Display',
  summary: 'A hairline between two groups. It can carry a short text in the middle.',
  use: ['Two groups that space alone does not tell apart.', 'A choice between two ways: this one or that one.', 'Groups of buttons in one row.'],
  avoid: ['Every row of a list. Space or Table reads calmer.', 'Between menu items. Menu has its own separator.', 'Around a block. Use Card.'],
  variants: [
    {
      id: 'A',
      demo: 'Line',
      title: 'Line',
      good: ['The quietest border there is.'],
      bad: ['Does not say what changes behind it.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Labelled',
      title: 'Line with a text',
      good: ['Names the group that follows without a heading.'],
      bad: ['Loud when it repeats every few rows.'],
    },
    {
      id: 'C',
      demo: 'Vertical',
      title: 'Vertical',
      good: ['Keeps short facts apart in one row.'],
      bad: ['When the row wraps, a line can end up first or last.'],
    },
  ],
  examples: [
    { demo: 'Tools', title: 'In a row of buttons', text: 'In a row that centers its items the line is half as tall as a button.' },
    { demo: 'Columns', title: 'Between columns', text: 'In a row that stretches its items the line is as tall as the row.' },
  ],
  parts: [
    {
      name: 'Separator',
      text: 'A separator for a screen reader as well. A text inside becomes its name.',
      props: [
        { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", text: 'Direction of the line.' },
        { name: 'children', type: 'ReactNode', text: 'A short text in the middle of a horizontal line.' },
      ],
    },
  ],
  keys: [],
  pillars: [
    'Shape: the line has the thickness of every other outline, 1 px, or 2 px when the system asks for more contrast.',
    'Color: one half-transparent line color, so it reads on a page, a card and a popup.',
    'Type: the line runs through the middle of the capital letters of its text.',
  ],
}

import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'table',
  title: 'Table',
  group: 'Display',
  summary: 'Rows and columns in one frame; a table wider than the page scrolls inside it.',
  use: ['The same facts about many things, to compare them.', 'Names and values that belong to one thing.'],
  avoid: ['It only places things on the page. Use a CSS grid.', 'Every row is opened and read alone. Use a list of Cards.'],
  variants: [
    {
      id: 'A',
      demo: 'HeaderRow',
      title: 'Header on top',
      good: ['The best one for comparing: every column has a name.'],
      bad: ['With one or two rows the header is louder than the data.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'HeaderColumn',
      title: 'Header at the side',
      good: ['Names and values of one thing, readable on a phone.'],
      bad: ['Describes one thing only.'],
    },
    {
      id: 'C',
      demo: 'Plain',
      title: 'Without a header',
      good: ['The calmest one, when the values explain themselves.'],
      bad: ['A screen reader cannot say what a value means.'],
    },
  ],
  examples: [
    { demo: 'Wide', title: 'More columns than room', text: 'The frame scrolls, the page does not. It takes focus, so the arrow keys scroll it too.' },
    { demo: 'Actions', title: 'An action in every row', text: 'Every button says the same, so its aria-label names the row.' },
  ],
  parts: [
    {
      name: 'Table',
      text: 'The frame and the table. It takes every native table prop except className and style.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Name of the table and of the area that scrolls.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'TableHead and TableBody.' },
      ],
    },
    {
      name: 'TableHead, TableBody, TableRow',
      text: 'The native thead, tbody and tr. They take every native prop except className and style.',
      props: [{ name: 'children', type: 'ReactNode', text: 'Rows, or the cells of a row.' }],
    },
    {
      name: 'TableHeader',
      text: 'A th: the name of a column or of a row.',
      props: [
        { name: 'scope', type: "'col' | 'row' | 'colgroup' | 'rowgroup'", default: "'col'", text: 'What the name belongs to.' },
        { name: 'numeric', type: 'boolean', default: 'false', text: 'Moves the name to the end, over a column of numbers.' },
        { name: 'children', type: 'ReactNode', text: 'The name. It stays on one line.' },
      ],
    },
    {
      name: 'TableCell',
      text: 'A td with one value.',
      props: [
        { name: 'numeric', type: 'boolean', default: 'false', text: 'Moves the value to the end of the cell and gives digits equal width.' },
        { name: 'children', type: 'ReactNode', text: 'The value: text, a badge or a button.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Moves to the frame of the table, then to the controls in its cells.'],
    ['Arrow left, Arrow right', 'Scroll a table that is wider than its frame.'],
  ],
  pillars: [
    'Space: the padding of the cells comes from the density setting.',
    'Type: body text in the cells, one step smaller and gray in the headers.',
    'Color: the frame and the lines between rows have one separator color.',
    'Focus: the ring goes around the frame.',
  ],
}

import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'stat',
  title: 'Stat',
  group: 'Display',
  summary: 'One number with its name, its change and what it is compared with.',
  use: ['One number that people come back to: pages today, storage, readers.', 'A row of a few numbers over a table or a list.'],
  avoid: ['Many numbers that people compare. Use Table.', 'A part of a whole. Use Meter or Progress.', 'A number in a sentence. Use Counter.'],
  variants: [
    {
      id: 'A',
      demo: 'Plain',
      title: 'Bare',
      good: ['Fits anywhere: in a row, a header or a panel.', 'The number is seen first, the words after it.'],
      bad: ['Says nothing about where one number ends and the next begins, so it needs room around it.'],
      pick: true,
    },
    { id: 'B', demo: 'InCard', title: 'In a card', good: ['One number is one thing on the page, ready for a Bento.'], bad: ['Six such cards are a wall of boxes.'] },
    { id: 'C', demo: 'Big', title: 'The one number', good: ['Read from across the room.'], bad: ['Works once on a screen.'] },
  ],
  examples: [{ demo: 'Row', title: 'In a row', text: 'Small ones over a document. A number that is not known yet says so in words.' }],
  parts: [
    {
      name: 'Stat',
      text: 'A name, a number and what changed. A screen reader hears them as a pair.',
      props: [
        { name: 'label', type: 'ReactNode', required: true, text: 'What the number counts.' },
        { name: 'value', type: 'number | null', required: true, text: 'The number. It rolls when it changes. With null the text of empty stands in its place.' },
        { name: 'format', type: '(value: number) => string', default: 'String', text: 'Writes the number.' },
        { name: 'unit', type: 'ReactNode', text: 'A quiet unit after the number.' },
        { name: 'change', type: "{ way: 'up' | 'down' | 'same', text, tone? }", text: 'An arrow and how much. The tone says if it is good news, because down is sometimes better.' },
        { name: 'note', type: 'ReactNode', text: 'What the number is compared with.' },
        { name: 'empty', type: 'ReactNode', text: 'Required with null: why there is no number.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: "'lg'", text: 'The number in 15, 20 or 28 px.' },
      ],
    },
  ],
  keys: [],
  pillars: [
    'Type: the number is one of the title sizes, so it stands in line with headings.',
    'Color: gray words and a black number. A tone colors only the change.',
    'Motion: the number rolls like Counter, because it is a Counter.',
  ],
}

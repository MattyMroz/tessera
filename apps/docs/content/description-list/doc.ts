import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'description-list',
  title: 'Description list',
  group: 'Display',
  summary: 'Names and values of one thing, in two columns that fit any width.',
  use: ['The details of a file, an order or a person.', 'A short bill: what, and how much.'],
  avoid: ['Many things with the same details. Use Table.', 'Values that people change. Use Field.', 'One number that matters most. Use Stat.'],
  variants: [
    { id: 'A', demo: 'Columns', title: 'Two columns', good: ['The names stand in one line, so a detail is found at once.', 'A long value goes on under itself.'], bad: ['One long name takes room from every value.'], pick: true },
    { id: 'B', demo: 'Ends', title: 'From end to end', good: ['Numbers stand under each other, as on a bill.'], bad: ['On a wide card the eye loses the line between a name and its value.'] },
    { id: 'C', demo: 'Stacked', title: 'Side by side', good: ['Three short facts take one line.'], bad: ['Harder to look through than a column.'] },
  ],
  examples: [],
  parts: [
    { name: 'DescriptionList', text: 'The list. Takes the props of a native dl.', props: [{ name: 'layout', type: "'columns' | 'ends' | 'stacked'", default: "'columns'", text: 'How a name stands to its value.' }] },
    { name: 'DescriptionItem', text: 'One pair.', props: [{ name: 'label', type: 'ReactNode', required: true, text: 'The name.' }, { name: 'children', type: 'ReactNode', required: true, text: 'The value: a text, a link, a dot of state.' }] },
  ],
  keys: [],
  pillars: ['Space: rows stand as far apart as parts of one group, columns as far as the parts of a card.', 'Color: gray names and black values, so the value is read first.'],
}

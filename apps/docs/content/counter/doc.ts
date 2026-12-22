import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'counter',
  title: 'Counter',
  group: 'Display',
  summary: 'A number whose digits roll when it changes. Only the digits that changed move.',
  use: ['A number that changes while people look at it: a total, a like, a count of done things.', 'Inside a Button, a Badge or a Stat. It takes the size and the color of the text around it.'],
  avoid: ['A number that never changes. Use Text.', 'A value that runs many times a second, such as a timer. It changes without a roll.', 'Every cell of a table. A few at a time are enough.'],
  variants: [
    {
      id: 'A',
      demo: 'Rolling',
      title: 'Digits roll',
      good: ['The eye sees that the number changed, and which way.', 'Digits that stay the same stand still.'],
      bad: ['A number that changes all the time would never rest, so fast changes do not roll.'],
      pick: true,
    },
    { id: 'B', demo: 'AtOnce', title: 'At once', good: ['The calmest one, right for a number nobody is waiting for.'], bad: ['A small change is easy to miss.'] },
  ],
  examples: [
    { demo: 'Bill', title: 'A price', text: 'format writes the whole number, with its currency and its separators. Signs that are not digits do not roll.' },
  ],
  parts: [
    {
      name: 'Counter',
      text: 'One number. Takes the props of a native span.',
      props: [
        { name: 'value', type: 'number', required: true, text: 'The number.' },
        { name: 'format', type: '(value: number) => string', default: 'String', text: 'Writes the number, for example with Intl.NumberFormat.' },
      ],
    },
  ],
  keys: [],
  pillars: [
    'Type: digits of one width, so the text around stays in place until a digit is added.',
    'Motion: 220 ms, only place and opacity. Without motion the number changes at once.',
    'A screen reader and a copied text get the whole number, never single digits.',
  ],
}

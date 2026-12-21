import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'spinner',
  title: 'Spinner',
  group: 'Feedback',
  summary: 'A short wait without a measure. It has the size of an icon and the color of the text around it.',
  use: ['A wait of one to a few seconds inside a line, a field or a menu row.', 'The place of an icon while its action runs.'],
  avoid: ['A button that is saving. Button has its own spinner: busy.', 'The amount done is known. Use Progress or Progress ring.', 'Content that loads into a known place. Use Skeleton.'],
  variants: [
    {
      id: 'A',
      demo: 'Arc',
      title: 'Arc',
      good: ['The same mark as in a busy button, so one page has one sign of waiting.', 'Clear down to 10 px.'],
      bad: ['Without the turn it looks like a broken circle.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Ring',
      title: 'Arc on a ring',
      good: ['Reads as a circle in a single frame.', 'Matches Progress ring when a measure arrives.'],
      bad: ['The part that turns is short: 6 px at xs.', 'Next to a busy button it is a second sign for the same thing.'],
    },
  ],
  examples: [
    { demo: 'WithText', title: 'Beside a text', text: 'The spinner takes the color of the text. The text already says what happens, so the spinner is hidden from a screen reader.' },
    { demo: 'BusyButton', title: 'In a button', text: 'Do not place a spinner in a button. busy shows it, keeps the width and blocks the action.' },
  ],
  parts: [
    {
      name: 'Spinner',
      text: 'A turning mark with a name for a screen reader.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'What is loading. Replace it with aria-hidden when a text beside the spinner says it.' },
        { name: 'aria-hidden', type: 'true', text: 'Hides the spinner from a screen reader. Then aria-label is not allowed.' },
        { name: 'variant', type: "'arc' | 'ring'", default: "'arc'", text: 'An open arc, or a quarter on a pale ring.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'The size of an icon at that step: 10, 12, 14, 16 and 18 px.' },
      ],
    },
  ],
  keys: [],
  pillars: [
    'Motion: one shared turn of 1.2 s for every spinner, on the compositor. It keeps turning when motion is reduced, because it is the only sign of waiting.',
    'Size: the box and the stroke of an icon, so it replaces one without a jump.',
    'Color: none of its own.',
  ],
}

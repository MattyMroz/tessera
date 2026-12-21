import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'progress-ring',
  title: 'Progress ring',
  group: 'Feedback',
  summary: 'Progress on a circle, for places too small for a bar. 99% never looks like 100%.',
  use: ['A list row, a toolbar or a button-sized spot where a bar does not fit.', 'One number that deserves the middle of a card.'],
  avoid: ['Several values to compare. Bars of the same length are easier to read, so use Progress.', 'A wait inside a line of text. Use Spinner.'],
  variants: [
    {
      id: 'A',
      demo: 'Inside',
      title: 'Value inside',
      good: ['The number and its share of the whole read in one look.'],
      bad: ['Twice as tall as a button.', 'Room for 4 characters.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Icon',
      title: 'Icon inside',
      good: ['As tall as a button, so it can take the place of one while it works.'],
      bad: ['Shows no number.'],
    },
    {
      id: 'C',
      demo: 'Alone',
      title: 'Ring alone',
      good: ['Fits a line of text.'],
      bad: ['Needs a text beside it to say what it counts.'],
    },
  ],
  examples: [
    { demo: 'Sizes', title: 'Sizes', text: 'The stroke is an eighth of a button of the same size, with and without a value: 2, 2.5, 3, 3.5 and 4.5 px.' },
    { demo: 'Steps', title: 'Steps', text: 'The new part of the arc fades in over the old one, so the ring never blinks.' },
  ],
  parts: [
    {
      name: 'ProgressRing',
      text: 'A progress bar for a screen reader, drawn as a circle.',
      props: [
        { name: 'value', type: 'number | null', required: true, text: 'How much is done, from 0 to max. null means the length is unknown: a quarter of the ring turns.' },
        { name: 'max', type: 'number', required: true, text: 'The value of a finished task.' },
        { name: 'aria-label, aria-labelledby', type: 'string', required: true, text: 'Name of the task, one of the two.' },
        { name: 'layout', type: "'bare' | 'inside'", default: "'bare'", text: 'inside writes the value in the middle and makes the ring twice as tall as a button.' },
        { name: 'format', type: '(value: number) => string', default: 'String', text: 'The value as people read it, in the middle and in a screen reader.' },
        { name: 'icon', type: 'ReactNode', text: 'An icon in the middle of a ring without a value.' },
        { name: 'tone', type: "'neutral' | 'accent' | 'danger' | 'success' | 'warning' | 'info'", text: 'Color of the arc. Without it the arc has the color of a solid button.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Diameter: the height of a button, or two of them around a value.' },
      ],
    },
  ],
  keys: [],
  pillars: [
    'Size: the circle fills its box, so its center is the center of the box at every size and zoom.',
    'Shape: round ends stand on the axes. Half is from 12 to 6 o’clock.',
    'Motion: opacity only for a new value, the shared turn for an unknown length.',
    'State: the track is the same ink as in Progress and in a switch that is off.',
  ],
}

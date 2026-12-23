import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Progress',
  group: 'Waiting',
  summary: 'How much of a job is done.',
  inRow: false,
  parts: {
    Progress: {
      label: 'What is being done. It stands over the rail.',
      bare: 'Shows the rail alone. The name stays for a screen reader.',
      aside: 'Puts the name beside the rail when there is room.',
      value: 'How much is done, or null when nobody knows.',
      min: 'Where the job starts.',
      max: 'Where the job ends.',
      variant: 'A rail in ten parts that fill one by one, or one whole line.',
      format: 'Writes the number for the reader.',
    },
  },
  examples: [
    { demo: 'Extremes', title: 'Edges', text: 'Nothing, everything, a number past the end, and a rail without words.' },
  ],
  keyboard: [],
  sources: [
    { title: 'uiarc, Progress', url: 'https://uiarc.dev/components/progress', took: 'The filled part slides in, so its end stays round.' },
    { title: 'Base UI, Progress', url: 'https://base-ui.com/react/components/progress', took: 'A job of unknown length has no number.' },
  ],
}

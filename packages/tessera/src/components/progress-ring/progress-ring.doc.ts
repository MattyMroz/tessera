import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Progress ring',
  group: 'Waiting',
  summary: 'How much of a job is done, drawn as a ring with the number inside.',
  inRow: true,
  parts: {
    ProgressRing: {
      label: 'What is being done. It stands under the ring.',
      bare: 'Shows the ring alone, as high as a button. The name stays for a screen reader.',
      value: 'How much is done, or null when nobody knows.',
      min: 'Where the job starts.',
      max: 'Where the job ends.',
      format: 'Writes the number inside the ring and for the reader. Keep it as short as a percent.',
    },
  },
  examples: [
    { demo: 'BesideWords', title: 'Beside words', text: 'A ring alone says how much, and the sentence beside it says of what.' },
    { demo: 'Extremes', title: 'Edges', text: 'A crumb is already a dot, and the ring closes only when everything is done.' },
  ],
  keyboard: [],
  sources: [
    {
      title: 'Mantine, Ring progress',
      url: 'https://mantine.dev/core/ring-progress',
      took: 'A pale full track, a start at the top, round ends and the number in the middle.',
    },
    {
      title: 'pmalay694, a small ring in a field',
      url: 'https://x.com/pmalay694/status/2133150924776644945',
      took: 'The ring as small as a control, and one move from the old amount to the new one.',
    },
    { title: 'uiarc, Activity rings', url: 'https://uiarc.dev/components/activity-rings', took: 'A change starts from what is on the screen, not from zero.' },
  ],
}

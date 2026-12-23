import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Meter',
  group: 'Content',
  summary: 'How much of a known space is taken, what takes it, and how much is left.',
  inRow: false,
  parts: {
    Meter: {
      label: 'What is measured. It stands over the rail.',
      items: 'What takes the space, from the most important, up to three things. More than three need a chart.',
      max: 'How much there is in all.',
      usedLabel: 'What stands at the end of the name, for example 11.5 of 15 GB. Without it there is the sum of the items.',
      restLabel: 'The name of what is left, for example Free. Without it the legend shows only what is taken.',
      format: 'Writes one amount, for example 6.2 GB.',
    },
  },
  examples: [{ demo: 'Extremes', title: 'Edges', text: 'Nothing, crumbs that still can be seen, and more than there is.' }],
  keyboard: [],
  sources: [
    {
      title: 'uiarc, Usage meter',
      url: 'https://uiarc.dev/components/usage-meter',
      took: 'One rail cut into kinds with a small gap, a legend with a dot and an amount for each, and the free space named in words.',
    },
    { title: 'Base UI, Meter', url: 'https://base-ui.com/react/components/meter', took: 'The role of a measure, which is not the role of a job in progress.' },
  ],
}

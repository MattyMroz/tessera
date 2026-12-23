import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Spinner',
  group: 'Waiting',
  summary: 'An arc that turns while the length of the wait is unknown.',
  inRow: false,
  parts: {
    Spinner: {
      label: 'What is being waited for, read aloud when the spinner appears.',
      quiet: 'Steps back together with quiet text next to it.',
      size: 'The step whose icons the spinner replaces. Without it the spinner takes the step around it.',
    },
  },
  examples: [{ demo: 'Sizes', title: 'Sizes', text: 'As large as the icon it replaces, with the same stroke.' }],
  keyboard: [],
  sources: [{ title: 'uiarc spinner', url: 'https://uiarc.dev/components/spinner', took: 'One quiet arc without a track.' }],
}

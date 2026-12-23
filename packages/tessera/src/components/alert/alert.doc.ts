import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Alert',
  group: 'Surfaces',
  summary: 'A message that stays in the page next to the thing it is about.',
  inRow: false,
  parts: {
    Alert: {
      tone: 'What kind of message it is. Every tone has its own sign; only danger colors the words and the plate.',
      icon: 'Another sign instead of the one of the tone.',
      title: 'The message in a few words.',
      description: 'What it means or what to do.',
      actions: 'One or two buttons under the text.',
    },
  },
  examples: [
    { demo: 'Tones', title: 'Tones', text: 'The sign carries the color and the words stay in ink.' },
    { demo: 'WithActions', title: 'With actions', text: 'An own icon and what can be done now.' },
    { demo: 'Extremes', title: 'Edges', text: 'A long title keeps the sign at its first line.' },
  ],
  keyboard: [],
  sources: [
    { title: 'uiarc alert', url: 'https://uiarc.dev/components/alert', took: 'Danger is read at once, the other tones when the reader is free.' },
    { title: 'Radix callout', url: 'https://www.radix-ui.com/themes/docs/components/callout', took: 'The icon stands at the first line of the text.' },
  ],
}

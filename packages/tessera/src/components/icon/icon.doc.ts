import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Icon',
  group: 'Content',
  summary: 'A sign from Lucide in the size and the color of the text next to it.',
  inRow: false,
  parts: {
    Icon: {
      children: 'One icon.',
      size: 'The step whose controls the icon belongs to. Without it the icon takes the step around it.',
      tone: 'The meaning of a status sign.',
      quiet: 'Steps back together with quiet text next to it.',
      label: 'What the sign says, when no text next to it says the same.',
    },
  },
  examples: [
    { demo: 'Sizes', title: 'Sizes', text: 'The stroke grows with the icon, so it always matches the weight of the text.' },
    { demo: 'Tones', title: 'Status', text: 'Every status has one sign and one color.' },
  ],
  keyboard: [],
  sources: [{ title: 'Lucide', url: 'https://lucide.dev', took: 'The drawings.' }],
}

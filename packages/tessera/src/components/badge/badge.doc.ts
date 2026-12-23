import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Badge',
  group: 'Content',
  summary: 'One quiet word about the state of a thing. The dot has the color, the word stays in ink.',
  inRow: true,
  parts: {
    Badge: {
      children: 'One or two words.',
      tone: 'What the state means. It colors the dot or the icon, and danger also the plate.',
      icon: 'An icon instead of the dot.',
    },
  },
  examples: [
    { demo: 'Icons', title: 'Icons', text: 'An icon says more than a dot to people who do not tell the colors apart.' },
    { demo: 'InText', title: 'In text', text: 'It is as high as the line it stands in, so it pushes nothing.' },
    { demo: 'Extremes', title: 'Edges', text: 'One digit and an address that has to end somewhere.' },
  ],
  keyboard: [],
  sources: [
    { title: 'Alvish on a quiet status', url: 'https://x.com/alvish/status/2131375068093845790', took: 'A state is a calm word, not a light.' },
    { title: 'uiarc badge', url: 'https://uiarc.dev/components/badge', took: 'The height of the line of the text.' },
  ],
}

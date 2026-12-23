import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Skeleton',
  group: 'Waiting',
  summary: 'The shapes of a view while its data are on the way. It takes them from the real elements inside, so nothing moves when the data come.',
  inRow: false,
  parts: {
    Skeleton: {
      busy: 'Whether the data are still on the way.',
      label: 'What is being loaded, read aloud when the shapes appear.',
      children: 'The view itself, with the words it already has. A text without words is drawn as long as its lines.',
    },
  },
  examples: [
    { demo: 'KnownWords', title: 'Known words', text: 'Loading again keeps the old words under the shapes, so every line is as long as it will be.' },
    { demo: 'SideBySide', title: 'Side by side', text: 'One light runs through all the skeletons on the screen.' },
    { demo: 'Controls', title: 'Controls', text: 'Fields, switches and buttons are drawn too, and nobody can press them until the data are here.' },
    { demo: 'Extremes', title: 'Edges', text: 'A text without words, a long text whose words are known, and a view that is here already.' },
  ],
  keyboard: [],
  sources: [
    {
      title: 'Emil Kowalski, the size of a skeleton',
      url: 'https://x.com/emilkowalski/status/2128144147479708045',
      took: 'The shapes have the exact size of what will stand there, so the swap takes one frame and nothing moves.',
    },
    {
      title: 'Radix Themes, Skeleton',
      url: 'https://www.radix-ui.com/themes/docs/components/skeleton',
      took: 'It goes around the real elements, takes their size and blocks every action on them.',
    },
    { title: 'uiarc, Skeleton', url: 'https://uiarc.dev/components/skeleton', took: 'The light passes from shape to shape, so the whole view waits as one.' },
  ],
}

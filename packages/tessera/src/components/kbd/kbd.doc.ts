import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Kbd',
  group: 'Content',
  summary: 'The keys of a shortcut, each on its own small plate.',
  inRow: true,
  parts: { Kbd: { keys: 'The keys in the order they are held, as they stand on the keyboard.' } },
  examples: [
    { demo: 'InText', title: 'In text', text: 'The keys stand in the line and push nothing.' },
    { demo: 'Extremes', title: 'Edges', text: 'One letter, signs, a key with a long name and one key pressed twice.' },
  ],
  keyboard: [],
  sources: [{ title: 'uiarc kbd', url: 'https://uiarc.dev/components/kbd', took: 'Keys inside keys, as the browser expects a shortcut to be written.' }],
}

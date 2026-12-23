import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Selection bar',
  group: 'Tracks',
  summary: 'Says how many things are chosen and what can be done with them. It floats at the bottom of the list and comes with the first chosen thing.',
  inRow: false,
  parts: {
    SelectionBar: {
      label: 'The name of the bar for screen readers.',
      count: 'How many things are chosen. With 0 the bar goes away.',
      countLabel: 'Makes the words of the count, for example "2 selected".',
      closeLabel: 'The name of the cross for screen readers.',
      onClose: 'Runs when the cross or Escape clears the selection.',
      children: 'The actions: ghost buttons.',
    },
  },
  examples: [
    { demo: 'OverList', title: 'Over a long list', text: 'It floats over the rows that scroll and has its own room under the last one.' },
    { demo: 'Extremes', title: 'Edges', text: 'Long words and more actions than one line can hold.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Goes through the actions to the cross.' },
    { keys: 'Escape', does: 'Clears the selection from inside the bar.' },
    { keys: 'Enter, Space', does: 'Run the action. When the bar goes away, the focus goes back to the list.' },
  ],
  sources: [
    { title: 'uiarc selection toolbar', url: 'https://uiarc.dev/components/blocks/selection-toolbar', took: 'The count first, the actions, the cross at the end, and the count is said aloud.' },
    { title: 'Roost', url: 'https://x.com/roostmail/status/2128236962209538107', took: 'Escape clears the selection.' },
  ],
}

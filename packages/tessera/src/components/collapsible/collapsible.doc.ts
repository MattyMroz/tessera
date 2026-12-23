import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Collapsible',
  group: 'Lists',
  summary: 'One row that opens what stands under it, for things that few people need.',
  inRow: false,
  parts: {
    Collapsible: {
      title: 'What the row says.',
      icon: 'An icon before the title.',
      end: 'A few quiet words before the chevron, for example a number.',
      open: 'Whether it is open, when the app decides.',
      defaultOpen: 'Whether it is open at the start.',
      onOpenChange: 'Runs when it opens and when it closes.',
      level: 'Makes the title a heading of this level. Without it the title is a plain button.',
      disabled: 'Takes the row out of use.',
      children: 'What opens. Plain words are quiet; anything else keeps its look.',
    },
  },
  examples: [
    { demo: 'Controlled', title: 'Opened by the app', text: 'A switch and the row open the same details.' },
    { demo: 'Extremes', title: 'Edges', text: 'A long title, a row out of use and nothing inside.' },
  ],
  keyboard: [{ keys: 'Enter or Space', does: 'Opens the row, and closes it when it is open.' }],
  sources: [
    {
      title: 'Base UI collapsible',
      url: 'https://base-ui.com/react/components/collapsible',
      took: 'The closed content stays on the page, so a search of the browser finds it and opens the row.',
    },
    {
      title: 'React Aria disclosure',
      url: 'https://react-aria.adobe.com/Disclosure',
      took: 'A button that tells whether it is open and what it opens. The height does not grow slowly, because Tessera changes a size in one frame.',
    },
  ],
}

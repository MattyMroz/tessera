import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Preview card',
  group: 'Surfaces',
  summary: 'A look at the place behind a link, after the pointer has rested on it for a moment.',
  inRow: false,
  parts: {
    PreviewCard: {
      trigger: 'The link. A tap and a click go to its address, as always.',
      media: 'A picture over the whole width of the card.',
      title: 'The name of the place or of the person.',
      description: 'One sentence about it.',
      children: 'More about it. It never holds anything that cannot be found behind the link, because a finger and a screen reader do not see the card.',
      open: 'Whether the card is open, when the app keeps it.',
      defaultOpen: 'Whether the card is open at the start, when it keeps that itself.',
      onOpenChange: 'Runs when the card opens or closes.',
    },
  },
  examples: [{ demo: 'Extremes', title: 'Edges', text: 'A long title and a word without spaces.' }],
  keyboard: [
    { keys: 'Tab', does: 'Opens the card of a link that takes the focus.' },
    { keys: 'Escape', does: 'Closes the card and leaves the focus on the link.' },
    { keys: 'Enter', does: 'Goes to the address of the link.' },
  ],
  sources: [
    { title: 'Base UI preview card', url: 'https://base-ui.com/react/components/preview-card', took: 'The pointer can go over to the card, and a finger goes straight to the address.' },
    { title: 'uiarc hover card', url: 'https://uiarc.dev/components/hover-card', took: 'A picture, a name and one sentence, and nothing to click.' },
  ],
}

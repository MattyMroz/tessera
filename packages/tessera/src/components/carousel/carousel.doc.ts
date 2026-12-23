import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Carousel',
  group: 'Content',
  summary: 'A row of things that stops on one of them. The ones beside it look in from the sides.',
  inRow: false,
  parts: {
    Carousel: {
      label: 'The name of the row for screen readers.',
      previousLabel: 'The name of the arrow that goes back.',
      nextLabel: 'The name of the arrow that goes on.',
      placeLabel: 'Makes the words of a place, for example "2 of 6". It names every thing and every dot, and it is shown when there are too many dots to count.',
      value: 'The thing in the middle, counted from 0, when the app keeps it.',
      defaultValue: 'The thing in the middle at the start.',
      onValueChange: 'Runs with the new place at once after an arrow, a dot or a key, and after a scroll or a pull when the row has stopped.',
      children: 'The things: cards, pictures, quotes. All of them get one width and one height.',
    },
  },
  examples: [
    { demo: 'Many', title: 'Many things', text: 'Words take the place of the dots.' },
    { demo: 'Led', title: 'Led by the app', text: 'The app sends the row to a thing and hears where the hand took it.' },
    { demo: 'Extremes', title: 'Edges', text: 'One thing alone, things of many heights and a button that Tab brings into view.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Comes to the row, to what can be used inside it and to the two arrows.' },
    { keys: 'Left, Right', does: 'Go to the next or the previous thing while the row has the focus.' },
    { keys: 'Home, End', does: 'Go to the first or the last thing.' },
  ],
  sources: [
    { title: 'Embla', url: 'https://www.embla-carousel.com', took: 'The row follows the hand one to one, lands on a thing and does not go round.' },
    { title: 'uiarc carousel', url: 'https://uiarc.dev/components/carousel', took: 'The dot of the thing in the middle is a capsule.' },
    { title: 'APG carousel', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/carousel/', took: 'Every thing is a named group, and the new place is said aloud.' },
  ],
  exceptions: [{ what: 'measures', file: 'carousel-drive.ts', reason: 'The row lands on a thing after a pull, and only the page knows where its things stand.' }],
}

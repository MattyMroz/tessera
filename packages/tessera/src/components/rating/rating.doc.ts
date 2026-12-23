import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Rating',
  group: 'Choices',
  summary: 'A mark given in stars, to choose or only to read.',
  inRow: true,
  parts: {
    Rating: {
      label: 'What is rated, for screen readers.',
      valueLabel: 'Writes a value for screen readers, for example 4 of 5 stars.',
      value: 'How many stars are full, when the app keeps it. Nothing chosen is zero.',
      defaultValue: 'How many stars are full at the start, when the rating keeps that itself.',
      onValueChange: 'Runs when another value is chosen, and with zero when the choice is taken back.',
      count: 'How many stars there are. More than seven do not fit a phone.',
      halves: 'Lets a half of a star be chosen.',
      readOnly: 'Only shows the value. Then it can be any fraction, for example an average.',
      name: 'The name of the value in a form. Nothing chosen sends nothing.',
      required: 'A form does not go without a choice.',
      disabled: 'Takes the stars out of use.',
    },
  },
  examples: [
    { demo: 'Halves', title: 'Halves', text: 'The left half of a star is a half, and the arrows go by halves too.' },
    { demo: 'OnlyToRead', title: 'Only to read', text: 'An average fills the last star in part.' },
    { demo: 'InForm', title: 'In a form', text: 'A required rating stops the form, and a reset takes the choice back.' },
    { demo: 'Extremes', title: 'Edges', text: 'Nothing, everything, seven stars and stars out of use.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Goes to the chosen star, or to the first one.' },
    { keys: '← → ↑ ↓', does: 'Choose one star less or more.' },
    { keys: 'Home End', does: 'Take the choice back, or choose all the stars.' },
    { keys: 'Backspace Delete', does: 'Take the choice back.' },
  ],
  sources: [
    {
      title: 'uiarc, Rating',
      url: 'https://uiarc.dev/components/rating',
      took: 'The stars fill up to the pointer before a click, a finger can slide over them, and an empty and a full star are two layers.',
    },
    { title: 'APG, Rating radio group', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/radio/examples/radio-rating/', took: 'Every star is a radio with the whole value in its name.' },
  ],
}

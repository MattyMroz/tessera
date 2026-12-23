import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Stepper',
  group: 'Content',
  summary: 'The steps of one process: what is done, where the reader is now and what is still ahead.',
  inRow: false,
  parts: {
    Stepper: {
      label: 'The name of the process for screen readers.',
      items: 'The steps in their order, each with a title and, when it needs one, a description.',
      value: 'The place of the current step, counted from zero. The number of all steps means that everything is done.',
      axis: 'A row that turns into a column in a narrow place, or a column from the start.',
      doneLabel: 'What a screen reader says after the title of a finished step.',
    },
  },
  examples: [
    { demo: 'InNarrowCard', title: 'In a narrow card', text: 'The row turns into a column by itself, because the words need the room.' },
    { demo: 'OnlyTitles', title: 'Only titles', text: 'The same steps in a row and in a column.' },
    { demo: 'Extremes', title: 'Edges', text: 'Nothing done, everything done, descriptions of different length and a word without spaces.' },
  ],
  keyboard: [],
  sources: [
    {
      title: 'uiarc, Stepper',
      url: 'https://uiarc.dev/components/stepper',
      took: 'A tick for a finished step, a full circle for the current one, and a rail that stops before each circle and fills up.',
    },
    {
      title: 'Material UI, Stepper',
      url: 'https://mui.com/material-ui/react-stepper',
      took: 'The same steps in a row and in a column, with the rail under the circles.',
    },
  ],
}

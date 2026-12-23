import type { ElementDoc } from '../../../../../../src/doc'

export const doc: ElementDoc = {
  title: 'Select',
  group: 'Fields',
  summary: 'One choice from a list that opens over the field.',
  inRow: true,
  parts: {
    Select: {
      items: 'What can be chosen: rows, or sections with a title and rows.',
      placeholder: 'What the field says before the first choice.',
      value: 'The id of the chosen row; null means nothing is chosen.',
      defaultValue: 'The id of the row chosen at the start, when the app does not keep the value.',
      onValueChange: 'Runs when another row is chosen, with its id.',
      side: 'Where the list opens.',
      name: 'The name of the value in a form.',
      required: 'A form without a choice is not sent.',
    },
  },
  examples: [],
  keyboard: [],
  sources: [],
}

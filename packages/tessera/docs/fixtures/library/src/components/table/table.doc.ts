import type { ElementDoc } from '../../../../../../src/doc'

export const doc: ElementDoc = {
  title: 'Table',
  group: 'Lists',
  summary: 'Rows of data on shared columns.',
  inRow: false,
  parts: {
    Table: {
      label: 'The name of the table for screen readers.',
      columns: 'What each column shows.',
      items: 'The data, one object with an id for each row.',
      sort: 'The sorted column; null means the order of items.',
      onChosenItemsChange: 'Runs when a choice changes, with all chosen ids.',
      chosenItems: 'The ids of the chosen rows.',
      chooseLabel: 'The name of the sign that chooses one row.',
    },
  },
  examples: [],
  keyboard: [],
  sources: [],
}

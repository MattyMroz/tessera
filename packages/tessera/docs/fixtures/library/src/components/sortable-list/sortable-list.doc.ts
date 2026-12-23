import type { ElementDoc } from '../../../../../../src/doc'

export const doc: ElementDoc = {
  title: 'Sortable list',
  group: 'Lists',
  summary: 'Rows that a hand or the keyboard puts in another order.',
  inRow: false,
  parts: {
    SortableList: {
      label: 'The name of the list for screen readers.',
      items: 'The rows.',
      order: 'The ids from top to bottom, when the app holds the order.',
      onOrderChange: 'Runs when a row is dropped in another place, with all ids.',
      momentLabel: 'What the screen reader says when a row is lifted, moved, dropped or returned.',
    },
  },
  examples: [],
  keyboard: [],
  sources: [],
  exceptions: [{ what: 'measures', file: 'sortable-list-drive.ts', reason: 'The rows make room for a row of any height.' }],
}

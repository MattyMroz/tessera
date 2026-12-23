import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Table',
  group: 'Lists',
  summary: 'Rows of data on shared columns, with thin lines between them and numbers to the right. Its titles stay while the rows scroll.',
  inRow: false,
  parts: {
    Table: {
      label: 'The name of the table for a screen reader.',
      columns:
        'What stands in each column: id, title, and cell, which draws one item. numeric puts numbers to the right, compare lets the title sort, width is hug, fill or a share from 0 to 1.',
      items: 'The data, one object with an id for every row. A new order of the items is a new order of the rows.',
      empty: 'The sentence of a table without rows.',
      sort: 'The column and the direction of the order, when the app decides. null is the order of the data.',
      defaultSort: 'The column and the direction at the start.',
      onSortChange: 'Runs with the new order when a title is pressed. When a server sorts, give compare that always returns 0 and send the order.',
      chosenItems: 'The ids of the chosen rows, when the app decides.',
      defaultChosenItems: 'The ids of the rows that are chosen at the start.',
      onChosenItemsChange: 'Runs with all chosen ids, also with the ones that are not among the items now.',
      chooseLabel: 'The name of the checkbox of a row, made for each item. It turns choosing on.',
      chooseAllLabel: 'The name of the checkbox over all rows.',
      actions: 'Controls at the end of a row, made for each item. They show under the pointer and with the focus.',
      href: 'The address of an item, made for each one. The whole row goes there, and what stands in the first column becomes a link.',
      onSelect: 'Runs with the item when its row is pressed. What stands in the first column becomes a button, unless href makes it a link.',
    },
  },
  examples: [
    { demo: 'Opening', title: 'Rows that open', text: 'The whole row is the button of its first column, and the cross at its end works alone. The app holds the order.' },
    { demo: 'InPane', title: 'Titles that stay', text: 'In a pane that is lower than its rows the table scrolls, not the page.' },
    { demo: 'Extremes', title: 'Edges', text: 'A long name, a column half as wide, a table without rows and one cell.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Goes through the titles that sort, the checkboxes, the rows that open and their controls.' },
    { keys: 'Enter or Space', does: 'Sorts by the title: up, down, and back to the order of the data. On a row it chooses or opens it.' },
    { keys: '↑ ↓ ← →', does: 'Scroll a table that is larger than its place, when the table has the focus.' },
  ],
  sources: [
    {
      title: 'uiarc sortable data table',
      url: 'https://uiarc.dev/components/sortable-data-table',
      took: 'Quiet titles over a thin line, a checkbox with three states over all rows, and an arrow only by the column that sorts.',
    },
    {
      title: 'React Aria Table',
      url: 'https://react-aria.adobe.com/Table',
      took: 'The titles stay while the rows scroll, and the first cell names its row for a screen reader.',
    },
    {
      title: 'Mantine Table',
      url: 'https://mantine.dev/core/table/',
      took: 'Numbers of equal width, so digits stand under digits.',
    },
  ],
  exceptions: [{ what: 'size', kilobytes: 4, reason: 'Base UI has no table, so the order, the choice and the cells are written here.' }],
}

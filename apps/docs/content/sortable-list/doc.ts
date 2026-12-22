import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'sortable-list',
  title: 'Sortable list',
  group: 'Display',
  summary: 'A list you put in order by hand, with the mouse, a finger or the keyboard. The others make room while you hold a row.',
  use: ['An order that only a person can decide: chapters, layers, a queue, steps.', 'A list with a sort, a reset or a "Move to the top", so that everyone sees where a row went.'],
  avoid: ['Choosing rows. Use Listbox.', 'Rows with levels, moved between folders. Use Tree.', 'Settings and links in a fixed order. Use Item in a list.'],
  variants: [
    {
      id: 'A',
      demo: 'Tiles',
      title: 'Tiles',
      good: ['The handle is always in sight, so nobody has to guess that the order can be changed.', 'The rows are one block, and the one that is held clearly comes out of it.'],
      bad: ['A dot pattern in every row, also when nobody moves anything.', 'Heavier than plain text next to other cards.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Numbers',
      title: 'With places',
      good: ['Says that the order means something: first, second, third.', 'The numbers stand still and the rows pass by them, so the new place is known before the row is put down.'],
      bad: ['One more column on the left.', 'Too much when the order is only a matter of taste.'],
    },
    {
      id: 'C',
      demo: 'Plain',
      title: 'Plain',
      good: ['The quietest: at rest there is only text.', 'Fits a side panel that is read more often than it is arranged.'],
      bad: ['With a mouse the handle shows only under the pointer, so it has to be found. On a phone it is always there.', 'An empty strip on the left at rest.'],
    },
  ],
  examples: [
    { demo: 'Steps', title: 'Rows of different heights', text: 'Take a high row past a low one: the edges meet, whatever the heights. The menu moves a row as well, and the row flies there above the others.' },
    { demo: 'Sorted', title: 'Sorted at a press', text: 'The list sorts itself with the same motion. Press the other name while the rows are still on their way: they turn around where they are.' },
  ],
  parts: [
    {
      name: 'SortableList',
      text: 'The rows, their handles and the sentences for a screen reader.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Name of the list for a screen reader.' },
        { name: 'items', type: 'readonly T[]', required: true, text: 'The rows in their order. Every one has an id and a name.' },
        { name: 'onItemsChange', type: '(items: T[]) => void', required: true, text: 'The new order, once, when a row is put down in a new place.' },
        { name: 'labels', type: 'SortableLabels', required: true, text: 'Name of the handle, a hint about the keys and the sentences that are read out.' },
        { name: 'children', type: '(item: T) => ReactNode', default: 'the name', text: 'What stands in a row. Usually an Item.' },
        { name: 'variant', type: "'tiles' | 'plain'", default: "'tiles'", text: 'Tiles of one block, or rows without a background.' },
        { name: 'numbers', type: 'boolean', default: 'false', text: 'The number of the place beside every row.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'The order cannot be changed.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Size of the text and the handles.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Goes from handle to handle. With a row in hand it puts the row down.'],
    ['Space, Enter', 'Lifts the row, and puts it down.'],
    ['Arrow up, Arrow down', 'Moves the held row by one place.'],
    ['Home, End', 'Moves it to the first or the last place.'],
    ['Escape', 'Takes the row back to where it was, also during a drag.'],
  ],
  pillars: [
    'Motion: rows move by translate alone, 220 ms, and the page is laid out once, when the row is put down.',
    'Depth: the row in hand has the light tile and the shadow of a menu.',
    'Shape: a block of rows is round only at its ends. The row in hand is round on every side.',
    'Space: 2 px between the rows, 8 px around the handle.',
    'States: the handle is a Button, with the same hover, press and focus.',
  ],
}

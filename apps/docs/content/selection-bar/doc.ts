import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'selection-bar',
  title: 'Selection bar',
  group: 'Actions',
  summary: 'What can be done with the chosen rows. It comes from below with the first one, and the number never pushes the actions aside.',
  use: ['A list or a table in which several rows can be chosen: delete, move, download.', 'Actions that make sense only for the chosen things.'],
  avoid: ['Actions on one row. Put them in the row, as in Item.', 'Tools that are always there. Use Toolbar.', 'A message that something is done. Use Toast.'],
  variants: [
    {
      id: 'A',
      demo: 'Foot',
      title: 'At the foot',
      good: ['Covers nothing and moves nothing: it takes the place of the line under the list.', 'Always in the same spot of the card, so the hand learns it.'],
      bad: ['Needs a line that is there also when nothing is chosen.', 'Out of sight when the card is longer than the window.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Floating',
      title: 'Floating',
      good: ['Stays at the bottom of the window however long the list is.', 'The first thing the eye finds after a click.'],
      bad: ['Over a long list it covers one or two rows until the end is reached.', 'Leaves an empty strip under the list while nothing is chosen.'],
    },
    {
      id: 'C',
      demo: 'Head',
      title: 'In place of the title',
      good: ['No extra line at all.', 'Close to where a list begins to be read.'],
      bad: ['The title is gone just when a lot happens under it.', 'Far from the thumb on a phone.'],
    },
  ],
  examples: [
    { demo: 'LongList', title: 'A long list on the page', text: 'Choose a file and scroll: the bar stays at the bottom of the window and comes to rest under the last row. The actions show their names, one of them opens a menu.' },
  ],
  parts: [
    {
      name: 'SelectionBar',
      text: 'The count, the actions and the button that lets the choice go.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Name of the bar for a screen reader.' },
        { name: 'count', type: 'number', required: true, text: 'How many are chosen. The bar is there while it is above 0.' },
        { name: 'total', type: 'number', required: true, text: 'How many there are. The widest number has its place from the start.' },
        { name: 'label', type: '(count: number) => string', required: true, text: 'The text of the count, for example 3 pages.' },
        { name: 'clearLabel', type: 'string', required: true, text: 'Name of the button at the end.' },
        { name: 'onClear', type: '() => void', required: true, text: 'That button, or Escape.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'The parts of Toolbar: ToolbarButton, ToolbarToggle, ToolbarMenu.' },
        { name: 'variant', type: "'bare' | 'raised'", default: "'bare'", text: 'A line as wide as its place, or an island that stays in the window.' },
        { name: 'rest', type: 'ReactNode', text: 'What stands there while nothing is chosen.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Size of the text and the actions.' },
        { name: 'sliding', type: "'stretch' | 'glide' | 'bounce' | 'off'", default: 'inherited', text: 'How the highlight of the actions travels.' },
      ],
    },
  ],
  keys: [
    ['Escape', 'Lets the choice go, also while the focus is in the list.'],
    ['Tab', 'Goes from the list to the actions.'],
    ['Arrow left, Arrow right', 'The previous or the next action.'],
    ['Home, End', 'The first action or the button that lets the choice go.'],
    ['Enter, Space', 'Runs the action. Afterwards the focus is back in the list.'],
  ],
  pillars: [
    'Motion: in 220 ms from below, out in 150 ms by fading alone.',
    'Space: the bar has its line in the layout from the start, so no row moves when it comes.',
    'Depth: the floating one has the shadow of a menu, because it lies over the list.',
    'Size: the actions are the tools of a toolbar, as high as every button of the same size.',
    'Type: figures of equal width, and only the digit that changes rolls.',
  ],
}

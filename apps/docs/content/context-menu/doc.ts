import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'context-menu',
  title: 'Context menu',
  group: 'Navigation',
  summary: 'The commands of the thing under the pointer, opened by a right click with the first row right at the pointer.',
  use: ['Views so dense that a button on every item would be noise: a canvas, a file list, a table.', 'A faster way to commands that a button or a menu also offers.'],
  avoid: [
    'The only way to a command. Nobody sees it is there, so add a button with a Menu.',
    'Text people may want to copy. This menu replaces the one of the browser.',
  ],
  variants: [
    {
      id: 'A',
      demo: 'Icons',
      title: 'Icons and shortcuts',
      good: ['A command is found by its icon before its name is read.', 'Teaches the shortcut that makes the menu unnecessary.'],
      bad: ['The widest one, so it covers more of what was clicked.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Words',
      title: 'Text alone',
      good: ['Narrow, so it covers little of what was clicked.'],
      bad: ['Every row has to be read.', 'Teaches no shortcuts.'],
    },
    {
      id: 'C',
      demo: 'Marks',
      title: 'Groups with checks',
      good: ['Settings of a canvas change right on the canvas.', 'Stays open while several of them change.'],
      bad: ['Tall: every group adds a label and a line.', 'Settings are hard to find this way, so keep them in a panel too.'],
    },
  ],
  examples: [
    { demo: 'Rows', title: 'A menu for every row', text: 'Each row is an area of its own. With the focus on a row the menu key opens the menu of that row.' },
    { demo: 'WithButton', title: 'Together with a button', text: 'The same rows stand in a Menu, so the commands are also behind a button everyone can see.' },
  ],
  parts: [
    {
      name: 'ContextMenu',
      text: 'Joins the area and the menu. Renders nothing itself.',
      props: [
        { name: 'onOpenChange', type: '(open: boolean, details) => void', text: 'The menu opened or closed. details.reason says why.' },
        { name: 'open, defaultOpen', type: 'boolean', default: 'false', text: 'Controlled or starting state.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Leaves the menu of the browser in place.' },
      ],
    },
    {
      name: 'ContextMenuArea',
      text: 'What can be right-clicked. It draws no box, so its children keep their own layout. Takes the props of a native div.',
      props: [{ name: 'children', type: 'ReactNode', required: true, text: 'Anything.' }],
    },
    {
      name: 'ContextMenuContent',
      text: 'The list. It takes the rows of Menu: MenuItem, MenuCheckboxItem, MenuRadioGroup, MenuGroup, MenuSeparator and MenuSubmenu.',
      props: [{ name: 'children', type: 'ReactNode', required: true, text: 'The rows.' }],
    },
  ],
  keys: [
    ['Menu key, Shift + F10', 'Opens the menu of the focused element inside the area.'],
    ['Arrow up, Arrow down', 'The previous or the next row.'],
    ['Home, End', 'The first or the last row.'],
    ['Letters', 'The next row that starts with them.'],
    ['Enter, Space', 'Runs the row or changes its check.'],
    ['Arrow right, Arrow left', 'Opens a submenu or goes back from it.'],
    ['Escape', 'Closes the menu. In a submenu it closes only the submenu.'],
  ],
  pillars: [
    'Size: a row has the height of a button of the same size.',
    'Shape: the menu is concentric with its rows, and the edge of the first row stands at the pointer.',
    'Sliding: one highlight follows the pointer from row to row and keeps its height on the way.',
    'Motion: the menu itself appears and disappears in one frame.',
  ],
}

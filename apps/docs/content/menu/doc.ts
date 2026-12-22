import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'menu',
  title: 'Menu',
  group: 'Navigation',
  summary: 'A list of commands under a button that opens in one frame, with one highlight that slides from row to row.',
  use: ['Several actions on one thing: rename, duplicate, delete.', 'Settings of a view that are on or off, with a check in front.'],
  avoid: [
    'One value out of a list, kept by a form. Use Select.',
    'Two or three actions that fit side by side. Use Button group.',
    'Text, fields or anything that is not a list. Use Popover.',
  ],
  variants: [
    {
      id: 'A',
      demo: 'Icons',
      title: 'Icons and shortcuts',
      good: ['A command is found by its icon before its name is read.', 'The shortcut stands where people look for the command.'],
      bad: ['The widest one.', 'A command without an obvious icon leaves a gap in the column.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Words',
      title: 'Text alone',
      good: ['Calm and narrow, good for up to six commands.'],
      bad: ['Every row has to be read.', 'Teaches no shortcuts.'],
    },
    {
      id: 'C',
      demo: 'Marks',
      title: 'Groups with checks',
      good: ['Shows what is on without opening anything else.', 'Stays open while several settings change.'],
      bad: ['Tall: every group adds a label and a line.', 'It holds state, so it does not fit commands that run once.'],
    },
  ],
  examples: [
    { demo: 'Submenus', title: 'Submenus', text: 'A row with a chevron opens more rows beside it. The highlight stays on that row while the pointer crosses to them.' },
    { demo: 'RowActions', title: 'Actions of a row', text: 'The button holds only an icon, so its name says which file it belongs to.' },
    { demo: 'Sort', title: 'One of a few', text: 'The page holds the choice and shows it on the button. The menu stays open after a choice.' },
    { demo: 'Account', title: 'As wide as the button', text: 'With width set to trigger the menu is never narrower than its button.' },
  ],
  parts: [
    {
      name: 'Menu',
      text: 'Joins the button and the list. Renders nothing itself.',
      props: [
        { name: 'open, defaultOpen', type: 'boolean', default: 'false', text: 'Controlled or starting state.' },
        { name: 'onOpenChange', type: '(open: boolean, details) => void', text: 'The menu opened or closed. details.reason says why.' },
        { name: 'modal', type: 'boolean', default: 'false', text: 'Blocks the page behind the menu and locks its scroll.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Blocks the menu.' },
      ],
    },
    {
      name: 'MenuTrigger',
      text: 'The button that opens the menu. Takes the props of Button.',
      props: [
        { name: 'variant', type: "'solid' | 'soft' | 'outline' | 'raised' | 'ghost'", default: "'ghost'", text: 'How much the button stands out.' },
        { name: 'icon, iconEnd', type: 'ReactNode', text: 'An icon before or after the label. An icon alone needs aria-label.' },
      ],
    },
    {
      name: 'MenuContent',
      text: 'The list. It opens under the button and above it when there is no room below.',
      props: [
        { name: 'width', type: "'content' | 'trigger'", default: "'content'", text: 'As wide as its rows, or at least as wide as the button.' },
        { name: 'side', type: "'top' | 'right' | 'bottom' | 'left'", default: "'bottom'", text: 'Where it opens. Take the right side in a narrow column of icons.' },
        { name: 'anchor', type: 'RefObject<Element>', default: 'the button', text: 'Another element to open at, such as a whole button group.' },
      ],
    },
    {
      name: 'MenuItem',
      text: 'One command.',
      props: [
        { name: 'onClick', type: '(event) => void', text: 'Runs the command, also from the keyboard.' },
        { name: 'icon', type: 'ReactNode', text: 'An icon before the name.' },
        { name: 'trail', type: 'ReactNode', text: 'The shortcut, at the end of the row.' },
        { name: 'tone', type: "'neutral' | 'accent' | 'danger' | 'success' | 'warning' | 'info'", text: 'Colors the text and the highlight of the row.' },
        { name: 'closeOnClick', type: 'boolean', default: 'true', text: 'Closes the menu after the command.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the row and blocks it.' },
      ],
    },
    {
      name: 'MenuCheckboxItem',
      text: 'A setting that is on or off. The menu stays open.',
      props: [
        { name: 'checked, defaultChecked', type: 'boolean', default: 'false', text: 'Controlled or starting state.' },
        { name: 'onCheckedChange', type: '(checked: boolean) => void', text: 'The setting changed.' },
        { name: 'trail', type: 'ReactNode', text: 'The shortcut, at the end of the row.' },
      ],
    },
    {
      name: 'MenuRadioGroup',
      text: 'One choice out of a few rows.',
      props: [
        { name: 'value, defaultValue', type: 'any', text: 'Controlled or starting choice.' },
        { name: 'onValueChange', type: '(value) => void', text: 'Another row was chosen.' },
      ],
    },
    {
      name: 'MenuRadioItem',
      text: 'One option of a MenuRadioGroup. The menu stays open.',
      props: [
        { name: 'value', type: 'any', required: true, text: 'The value of the option.' },
        { name: 'trail', type: 'ReactNode', text: 'The shortcut, at the end of the row.' },
      ],
    },
    {
      name: 'MenuGroup, MenuGroupLabel, MenuSeparator',
      text: 'Rows under a small label, which names the group for a screen reader, and a line between two groups.',
      props: [{ name: 'children', type: 'ReactNode', text: 'The label and the rows of the group, or the text of the label. The line has none.' }],
    },
    {
      name: 'MenuSubmenu',
      text: 'Joins a row and the menu beside it.',
      props: [
        { name: 'defaultOpen', type: 'boolean', default: 'false', text: 'Opens together with its menu.' },
        { name: 'onOpenChange', type: '(open: boolean, details) => void', text: 'The submenu opened or closed.' },
      ],
    },
    {
      name: 'MenuSubmenuTrigger',
      text: 'The row that opens the submenu.',
      props: [
        { name: 'icon', type: 'ReactNode', text: 'An icon before the name.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the row and blocks it.' },
      ],
    },
    {
      name: 'MenuSubmenuContent',
      text: 'The rows of the submenu. Takes the same rows as MenuContent.',
      props: [{ name: 'children', type: 'ReactNode', text: 'The rows.' }],
    },
  ],
  keys: [
    ['Enter, Space, Arrow down', 'On the button: opens the menu at the first row. Arrow up opens it at the last.'],
    ['Arrow up, Arrow down', 'The previous or the next row.'],
    ['Home, End', 'The first or the last row.'],
    ['Letters', 'The next row that starts with them.'],
    ['Enter, Space', 'Runs the row or changes its check.'],
    ['Arrow right, Arrow left', 'Opens a submenu or goes back from it.'],
    ['Escape', 'Closes the menu and returns to the button. In a submenu it closes only the submenu.'],
  ],
  pillars: [
    'Size: a row has the height of a button of the same size.',
    'Shape: the menu is concentric with its rows at every corner setting.',
    'Sliding: one highlight follows the pointer from row to row and keeps its height on the way.',
    'Motion: the menu itself appears and disappears in one frame.',
    'Depth: the overlay level, solid in every material so the text behind never shows through.',
  ],
}

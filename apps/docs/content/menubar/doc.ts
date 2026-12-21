import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'menubar',
  title: 'Menubar',
  group: 'Navigation',
  summary: 'The menus of an app in one row: once one is open, the pointer and the arrows walk through the others.',
  use: ['A desktop app with more commands than a toolbar can hold.', 'Commands people look up by name and whose shortcuts they want to learn.'],
  avoid: ['One or two menus. Use Menu.', 'The pages of a site. Use Nav.', 'Tools used every minute. Use Toolbar and keep the menus for the rest.'],
  variants: [
    {
      id: 'A',
      demo: 'Neutral',
      title: 'One highlight',
      good: ['One gray pill follows the pointer and holds the open menu.', 'Quiet above any content.'],
      bad: ['The open menu and the pointer look the same.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Accent',
      title: 'Accent',
      good: ['The open menu and its rows take the accent of the theme.'],
      bad: ['With the black and white accent of this site it looks almost like A.', 'A second color at the top of the window.'],
    },
    {
      id: 'C',
      demo: 'Small',
      title: 'Small',
      good: ['Fits a title bar 28 px high.', 'The menus shrink together with the bar.'],
      bad: ['Rows of 20 px are hard to hit with a finger.'],
    },
  ],
  examples: [
    { demo: 'TitleBar', title: 'A title bar', text: 'The bar takes the free room, so the name of the file and the buttons stay at the end.' },
    { demo: 'Narrow', title: 'Not enough room', text: 'Menus that do not fit move behind the last button, each with all of its rows.' },
  ],
  parts: [
    {
      name: 'Menubar',
      text: 'The row of menus. It has no background and takes the width of its parent.',
      props: [
        { name: 'moreLabel', type: 'string', required: true, text: 'Names the button with the menus that do not fit, for a screen reader.' },
        { name: 'variant', type: "'accent'", text: 'Marks the open menu with the accent. Without it one gray pill does both jobs.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height of the bar and of the rows in its menus.' },
      ],
    },
    {
      name: 'MenubarMenu',
      text: 'One menu. Its children are the rows of Menu: MenuItem, MenuCheckboxItem, MenuRadioGroup, MenuGroup, MenuSeparator and MenuSubmenu.',
      props: [
        { name: 'label', type: 'string', required: true, text: 'The name on the bar.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'The rows.' },
      ],
    },
  ],
  keys: [
    ['Arrow left, Arrow right', 'The previous or the next menu. When one is open, the next one opens.'],
    ['Enter, Space, Arrow down', 'Opens the menu at its first row.'],
    ['Tab, Shift + Tab', 'In an open menu: opens the next or the previous one.'],
    ['Arrow up, Arrow down, Home, End', 'Moves between the rows.'],
    ['Escape', 'Closes the menu and returns to its name on the bar.'],
    ['Alt, F10', 'Goes to the first menu, once the app calls useMenubarHotkeys from tessera/behavior/menubar-hotkey.'],
  ],
  pillars: [
    'Size: a name on the bar has the height of a button of the same size.',
    'Shape: the edge of the rows stands exactly under the edge of the name.',
    'Sliding: one pill moves along the bar; the open menu flies from its neighbor in 100 ms.',
    'Motion: a menu appears and disappears in one frame.',
  ],
}

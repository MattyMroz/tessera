import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'sidebar',
  title: 'Sidebar',
  group: 'Navigation',
  summary: 'A side column of an app that folds to a strip of icons. The icons stay where they are and the names move into tooltips.',
  use: ['The pages of an app that people move between all day.', 'A strip of areas next to a panel, as in a code editor.', 'A column that has to give its room to the work now and then.'],
  avoid: [
    'A site with four or five pages. Use Nav in a row in the header.',
    'Panels that people move around. Use Leaves.',
    'A phone. Put the same rows in Sheet.',
  ],
  variants: [
    {
      id: 'A',
      demo: 'Island',
      title: 'Island',
      good: ['Its own surface with round corners, like every card and window here.', 'Clear where the column ends without a line.'],
      bad: ['Takes 8 px more on every side than a column at the edge.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Flush',
      title: 'Flush',
      good: ['The most room for the work.', 'Known from code editors.'],
      bad: ['Needs a line to end, so the screen looks more like a table.'],
    },
    {
      id: 'C',
      demo: 'Gray',
      title: 'Gray column',
      good: ['The page you are on stands out the most, on a raised pill.', 'The white work area comes forward.'],
      bad: ['A large gray area. In the dark mode it is the darkest thing on the screen.'],
    },
  ],
  examples: [
    { demo: 'IconsAndPanel', title: 'Icons and a panel', text: 'A column that is always folded chooses the area, and a panel beside it shows the tree. A second click on the same icon closes the panel. Drag the line to change its width.' },
    { demo: 'LongList', title: 'A long list', text: 'Only the middle scrolls. The button above and the row below stay, and the storage hides when the column folds.' },
    { demo: 'Phone', title: 'On a phone', text: 'The same rows open in a Sheet from the left. Choosing a page closes it.' },
  ],
  parts: [
    {
      name: 'Sidebar',
      text: 'The column. It is as tall as the element around it.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Names the column and its scrolling middle for a screen reader.' },
        { name: 'variant', type: "'island' | 'flush' | 'sunken'", default: "'island'", text: 'A surface of its own, a part of the page with a line, or a gray column.' },
        { name: 'folded', type: 'boolean', text: 'Whether only the icons are in sight. Set it to keep the state yourself, for example to save it.' },
        { name: 'defaultFolded', type: 'boolean', default: 'false', text: 'The first state, when the column keeps it by itself.' },
        { name: 'onFoldedChange', type: '(folded: boolean) => void', text: 'Called by SidebarFold and by the shortcut.' },
        { name: 'shortcut', type: 'string', text: "The shortcut that folds it, such as 'mod+b'. Mod is Command on Apple and Control elsewhere." },
        { name: 'fill', type: 'boolean', default: 'false', text: 'Takes the width of the element around it, such as a panel of Splitter.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height of a row and size of an icon, and with them the width of the folded column.' },
      ],
    },
    {
      name: 'SidebarHeader, SidebarFooter',
      text: 'What stays in sight above and below: buttons and menus. A button here starts at the same place as a row.',
      props: [{ name: 'children', type: 'ReactNode', required: true, text: 'Button and MenuTrigger elements with an icon, SidebarFold, or SidebarWide.' }],
    },
    {
      name: 'SidebarBody',
      text: 'The middle, which scrolls.',
      props: [{ name: 'children', type: 'ReactNode', required: true, text: 'Nav elements. Every row needs an icon, because it is all that is left when the column folds.' }],
    },
    {
      name: 'SidebarFold',
      text: 'The button that folds the column. Takes the props of Button.',
      props: [
        { name: 'foldLabel', type: 'string', required: true, text: 'Its name while the column is wide.' },
        { name: 'unfoldLabel', type: 'string', required: true, text: 'Its name while the column is folded, shown in the tooltip.' },
        { name: 'icon', type: 'ReactNode', default: 'a panel', text: 'Another icon, for a column on the right.' },
        { name: 'iconEnd', type: 'ReactNode', text: 'The shortcut, on a Kbd.' },
      ],
    },
    {
      name: 'SidebarWide',
      text: 'Anything that has no icon to shrink to, such as a meter or a note. It is gone while the column is folded.',
      props: [{ name: 'children', type: 'ReactNode', required: true, text: 'The content.' }],
    },
  ],
  keys: [
    ['Tab, Shift + Tab', 'The next or the previous row. In a folded column the name shows at once.'],
    ['Enter', 'Opens the page or presses the button.'],
    ['The shortcut of the app', 'Folds and unfolds the column from anywhere on the page.'],
  ],
  pillars: [
    'Size: the folded column is as wide as one icon with the padding of a row, so no icon moves by a pixel.',
    'Layout: the wide column is 240 px.',
    'Motion: the width changes in one frame, because a moving width would lay out the whole page again and again. Only the names fade in.',
    'Shape: the corner of the column is the corner of a row plus the padding around it, so both arcs share one center.',
    'State: the count of a row and the end of a button hide with the name, and a short line stands where a group had its label.',
  ],
}

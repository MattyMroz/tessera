import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'nav',
  title: 'Nav',
  group: 'Navigation',
  summary: 'Links to the pages of an app, in a column or in a row, with one highlight that slides to the page you are on.',
  use: ['The pages of an app or a site, in a side column.', 'The few main pages of a site, in a row in its header.', 'The sections of one long page, next to its text.'],
  avoid: [
    'Views that swap in one place and have no address of their own. Use Tabs.',
    'Actions. Use Menu or Toolbar.',
    'The way back up from a page. Use Breadcrumb.',
  ],
  variants: [
    {
      id: 'A',
      demo: 'List',
      title: 'Text alone',
      good: ['The calmest one: nothing moves but the highlight.', 'Fits the narrowest column.'],
      bad: ['Every name has to be read, so more than ten pages need groups.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Icons',
      title: 'Icons and counts',
      good: ['A page is found by its icon before its name is read.', 'The count says where something waits.'],
      bad: ['Needs a different icon for every page.', 'Louder than text next to a busy screen.'],
    },
    {
      id: 'C',
      demo: 'Raised',
      title: 'Raised',
      good: ['The clearest sign of the page you are on.', 'The same pill as in Toggle group.'],
      bad: ['Needs a gray column. On white only a faint shadow is left.', 'The column adds one more surface to the screen.'],
    },
  ],
  examples: [
    { demo: 'SiteHeader', title: 'In a header', text: 'The highlight stretches from name to name, as in Toggle group. The bar at the top of this site is built the same way.' },
    { demo: 'SettingsScreen', title: 'A settings screen', text: 'The list stands on the left and the chosen section on the right.' },
    { demo: 'Router', title: 'With a router', text: 'The link comes from your router and the current page from the address. Here it is the address of this page.' },
    { demo: 'LongNames', title: 'Long names', text: 'A name that does not fit ends with an ellipsis and the count keeps its place.' },
  ],
  parts: [
    {
      name: 'Nav',
      text: 'The column or the row, and its highlight.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Names the navigation for a screen reader.' },
        { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", text: 'A side column, or a row for a header. A row that does not fit goes on in the next line.' },
        { name: 'variant', type: "'active' | 'raised'", default: "'active'", text: 'A filled highlight, or a raised pill for a gray column.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height of a row, the same scale as a button.' },
        { name: 'sliding', type: "'stretch' | 'glide' | 'bounce' | 'off'", default: 'inherited', text: 'How the highlight travels to the next page.' },
      ],
    },
    {
      name: 'NavGroup',
      text: 'A few links under a small label. Without a label it keeps plain links together next to labelled groups.',
      props: [
        { name: 'label', type: 'ReactNode', text: 'The name of the group.' },
        { name: 'count', type: 'ReactNode', text: 'A number at the end of the label.' },
      ],
    },
    {
      name: 'NavItem',
      text: 'One link. Takes the props of a native anchor.',
      props: [
        { name: 'href', type: 'string', required: true, text: 'The address.' },
        { name: 'current', type: 'boolean', default: 'false', text: 'Marks the page you are on. Set it on one item only.' },
        { name: 'link', type: 'ComponentType', default: 'a', text: 'The link of your router.' },
        { name: 'icon', type: 'ReactNode', text: 'An icon before the name.' },
        { name: 'trail', type: 'ReactNode', text: 'A count or a shortcut at the end of the row.' },
      ],
    },
  ],
  keys: [
    ['Tab, Shift + Tab', 'The next or the previous link. The highlight goes with the focus.'],
    ['Enter', 'Opens the page.'],
  ],
  pillars: [
    'Size: a row and a group label have the height of a button of the same size.',
    'Sliding: the highlight travels up and down in one piece, and stretches on its way along a row.',
    'Space: two highlights never touch: 2 px in a column, 4 px in a row.',
    'State: a second highlight follows the pointer and hides on the current page.',
    'Type: in a column the current page is set in medium weight and the others in regular. In a row every name is medium, so no name moves its neighbors.',
  ],
}

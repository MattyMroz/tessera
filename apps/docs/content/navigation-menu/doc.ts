import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'navigation-menu',
  title: 'Navigation menu',
  group: 'Navigation',
  summary: 'The header of a web site with panels of links. One panel travels between the items, and a slant of the mouse over another item does not lose it.',
  use: ['The header of a web site with more pages than fit in a row.', 'Pages that need a picture or a sentence each.', 'A site for a computer and a phone: on a narrow screen the same items become a list.'],
  avoid: ['Links in a row without panels. Use Nav with orientation="horizontal".', 'Commands of an app. Use Menubar.', 'Views of one page. Use Tabs.'],
  variants: [
    {
      id: 'A',
      demo: 'UnderItem',
      title: 'Panel under its item',
      good: ['The panel is as big as what it shows.', 'Its text stands under the name of the item, so the eye does not travel.'],
      bad: ['The size changes in one frame when a big panel follows a small one.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Wide',
      title: 'As wide as the menu',
      good: ['The panel stands still, only the content moves.', 'Room for four or five columns.'],
      bad: ['Three links in a wide panel leave it empty.', 'Covers more of the page.'],
    },
  ],
  examples: [
    { demo: 'Current', title: 'Where you are', text: 'The dark pill stays on the item with the open page, in the bar and in the panel. The lighter one follows the mouse.' },
    { demo: 'Phone', title: 'On a phone', text: 'No room for the items, so a menu button opens them in a sheet. The panels unfold in place and the buttons stand at the bottom, near the thumb.' },
  ],
  parts: [
    {
      name: 'NavigationMenu',
      text: 'The bar. It takes the room that is left in a row, so put it in a flex row next to the logo.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Name of the navigation for a screen reader.' },
        { name: 'menuLabel', type: 'string', required: true, text: 'Name of the menu button and title of the sheet.' },
        { name: 'closeLabel', type: 'string', required: true, text: 'Name of the button that closes the sheet.' },
        { name: 'panel', type: "'item' | 'wide'", default: "'item'", text: 'Under its item, or as wide as the menu.' },
        { name: 'actions', type: 'ReactNode', text: 'Buttons at the end of the bar, and at the bottom of the sheet.' },
        { name: 'size, sliding', type: "'xs' … 'xl', 'stretch' … 'off'", default: 'inherited', text: 'Height of the items, and how the highlight travels.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'Items.' },
      ],
    },
    {
      name: 'NavigationMenuItem',
      text: 'One item: a button with a panel, or a link.',
      props: [
        { name: 'label', type: 'ReactNode', required: true, text: 'Name of the item.' },
        { name: 'children', type: 'ReactNode', text: 'Groups of the panel.' },
        { name: 'aside', type: 'ReactNode', text: 'A tile at the end of the panel for one thing worth showing.' },
        { name: 'footer', type: 'ReactNode', text: 'A tile under the panel for a link or two.' },
        { name: 'href, link', type: 'string, ComponentType', text: 'A link instead of a panel, and the link component of your router.' },
        { name: 'current', type: 'boolean', default: 'false', text: 'The open page, or the item whose panel has it.' },
      ],
    },
    {
      name: 'NavigationMenuGroup',
      text: 'A column of links.',
      props: [
        { name: 'label', type: 'ReactNode', text: 'Small heading. Without it, aria-label is required.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'Links.' },
      ],
    },
    {
      name: 'NavigationMenuLink',
      text: 'One link, drawn as an Item. It closes the panel.',
      props: [
        { name: 'href', type: 'string', required: true, text: 'The address.' },
        { name: 'title', type: 'ReactNode', required: true, text: 'Name of the page.' },
        { name: 'description', type: 'ReactNode', text: 'One short line under it.' },
        { name: 'icon, media, badge, trail', type: 'ReactNode', text: 'As in Item.' },
        { name: 'current', type: 'boolean', default: 'false', text: 'The open page.' },
        { name: 'link, onClick', type: 'ComponentType, MouseEventHandler', text: 'Link component of your router, and what else happens.' },
      ],
    },
  ],
  keys: [
    ['Tab, Arrows', 'Move along the bar. With a panel open the arrows take it along.'],
    ['Enter, Space', 'Open or close the panel.'],
    ['Arrow down', 'Opens the panel and moves to its first link.'],
    ['Tab in the panel', 'Goes through the links and then back to the bar.'],
    ['Escape', 'Closes the panel and returns to the item.'],
  ],
  pillars: [
    'Sliding: the highlight stretches along the bar and stays on the open item; the panel flies by the popup engine of Menubar.',
    'Motion: only translate and opacity move; the size of the panel changes in one frame.',
    'Shape: panel, tiles and rows have concentric corners.',
    'Space: the text of the panel stands exactly under the name of the item.',
    'Depth: the panel is an overlay, as every popup.',
  ],
}

import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'breadcrumb',
  title: 'Breadcrumb',
  group: 'Navigation',
  summary: 'The way from the top of a site or a folder tree down to the page you are on. A long path folds its middle into a menu.',
  use: ['A page that lies two or more levels deep.', 'A folder tree where people go up as often as down.'],
  avoid: ['The only way around a site. Use Nav next to it.', 'Steps of a form. The steps are not places to come back to.', 'A flat site with one level of pages.'],
  variants: [
    {
      id: 'A',
      demo: 'Links',
      title: 'Links',
      good: ['Says what it is: a line of links, quiet above a title.', 'The first name starts exactly at the edge of the column.', 'The underline stays clear of the letters and shows only under the pointer.'],
      bad: ['Until the pointer is there, only the gray says that a name is a link.', 'A short name is a small target.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Buttons',
      title: 'Buttons',
      good: ['A larger target around every name.', 'One highlight slides from level to level, the same as in a menu.'],
      bad: ['Looks like a row of actions, although nothing happens but a change of page.', 'The first name stands inside the column, not at its edge.'],
    },
    {
      id: 'C',
      demo: 'Track',
      title: 'Track',
      good: ['Looks like an address bar, good for a file browser.', 'The raised place slides when a folder opens.'],
      bad: ['Too heavy above the title of an article.'],
    },
  ],
  examples: [
    { demo: 'PageHead', title: 'Above a title', text: 'The text lines up with the title. link takes the link of your router.' },
    { demo: 'Slashes', title: 'Slashes', text: 'A path of files reads better with slashes; everything else keeps the arrows.' },
    { demo: 'Folders', title: 'A folder tree', text: 'Without an address a level is a button. From the fifth folder on the middle folds into a menu.' },
    { demo: 'LongNames', title: 'Long names', text: 'The longest names shrink first and end with an ellipsis. The whole name shows under the pointer.' },
  ],
  parts: [
    {
      name: 'Breadcrumb',
      text: 'A navigation landmark with an ordered list. Its children are the levels, from the top down.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Names the path for a screen reader.' },
        { name: 'moreLabel', type: 'string', required: true, text: 'Names the button that opens the folded levels.' },
        { name: 'variant', type: "'link' | 'button' | 'track'", default: "'link'", text: 'Plain links, buttons with a sliding highlight, or buttons in a track.' },
        { name: 'separator', type: "'chevron' | 'slash'", default: "'chevron'", text: 'What stands between the levels.' },
        { name: 'shown', type: 'number', default: '4', text: 'How many places the path takes before the middle folds, the menu button included.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height of a level, the same scale as a button.' },
        { name: 'sliding', type: "'stretch' | 'glide' | 'bounce' | 'off'", default: 'inherited', text: 'How the highlight and the raised place travel.' },
      ],
    },
    {
      name: 'BreadcrumbItem',
      text: 'One level. Without href and onClick it is the page you are on.',
      props: [
        { name: 'href', type: 'string', text: 'The address of the level.' },
        { name: 'link', type: 'ComponentType', default: 'a', text: 'The link of your router.' },
        { name: 'onClick', type: '(event: MouseEvent) => void', text: 'Without href it makes the level a button, for a path that has no addresses.' },
        { name: 'icon', type: 'ReactNode', text: 'An icon before the name.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'The name of the level.' },
      ],
    },
  ],
  keys: [
    ['Tab, Shift + Tab', 'The next or the previous level.'],
    ['Enter', 'Opens the level or the menu with the folded ones.'],
    ['Arrow up, Arrow down', 'Moves in that menu; Escape closes it.'],
  ],
  pillars: [
    'Type: the way up is gray, the page you are on is black in medium weight. The underline is one pixel thick and stays below the tails of p and g.',
    'Size: a level is as high as a button, so the path fits beside one.',
    'Sliding: with buttons one highlight travels between the levels and stays on the menu button while its menu is open.',
    'Focus: the ring stands four pixels from the letters of a link and inside a button.',
  ],
}

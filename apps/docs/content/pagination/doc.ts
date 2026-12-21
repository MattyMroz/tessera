import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'pagination',
  title: 'Pagination',
  group: 'Navigation',
  summary: 'Moves through a long list page by page. The number of cells and their width never change, so the arrows stay under the pointer.',
  use: ['Results, orders or articles that come from a server in pages.', 'A list people come back to: the page can be a part of the address.'],
  avoid: ['A feed nobody reads to the end. Load more while scrolling.', 'Fewer than two pages. Leave it out.', 'Views of one thing. Use Tabs.'],
  variants: [
    {
      id: 'A',
      demo: 'Track',
      title: 'Track',
      good: ['Reads as one control, the same as a toggle group.', 'The raised page is clear in both modes.'],
      bad: ['Heavier than a list of numbers under a quiet table.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Bare',
      title: 'Numbers alone',
      good: ['The lightest one, for the foot of a table.'],
      bad: ['The current page is a flat gray circle, close to the gray under the pointer.'],
    },
    {
      id: 'C',
      demo: 'Compact',
      title: 'Compact',
      good: ['Fits a phone and the corner of a panel at any number of pages.'],
      bad: ['No way to jump to the last page or a few pages ahead.'],
    },
  ],
  examples: [
    { demo: 'Orders', title: 'Under a table', text: 'The page of the screen holds the number and picks the rows.' },
    { demo: 'Links', title: 'Pages with an address', text: 'With href every number is a link: it can be opened in a new tab and found by a search engine. link takes the link of your router.' },
  ],
  parts: [
    {
      name: 'Pagination',
      text: 'A navigation landmark with an arrow at each end.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Names the list the pages belong to.' },
        { name: 'count', type: 'number', required: true, text: 'How many pages there are.' },
        { name: 'page, defaultPage', type: 'number', default: '1', text: 'Controlled or starting page, counted from 1.' },
        { name: 'onPageChange', type: '(page: number) => void', text: 'The page that was asked for.' },
        { name: 'previousLabel, nextLabel', type: 'string', required: true, text: 'Names of the two arrows for a screen reader.' },
        { name: 'pageLabel', type: '(page: number) => string', required: true, text: 'Name of a page number, such as Page 5.' },
        { name: 'href, link', type: '(page: number) => string, ComponentType', text: 'Renders links; link takes the anchor of your router.' },
        { name: 'variant', type: "'track' | 'bare' | 'compact'", default: "'track'", text: 'Numbers in a track, numbers alone, or a count between the arrows.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height of a cell, the same scale as a button.' },
        { name: 'sliding', type: "'stretch' | 'glide' | 'bounce' | 'off'", default: 'inherited', text: 'How the raised page travels.' },
      ],
    },
  ],
  keys: [
    ['Tab, Shift + Tab', 'The next or the previous arrow or number.'],
    ['Enter, Space', 'Goes to the page. An arrow keeps the focus at the last page, it only stops working.'],
  ],
  pillars: [
    'Size: a number is a circle as high as a button; three digits make a capsule, and then every cell is that wide.',
    'Type: digits of one width, so a number never shifts its neighbors.',
    'Sliding: the raised page travels to the chosen number; a lighter highlight follows the pointer under it.',
    'Shape: the track is concentric with the raised page at every corner setting.',
  ],
}

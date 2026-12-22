import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'splitter',
  title: 'Splitter',
  group: 'Layout',
  summary: 'Panels whose sizes you drag. The handle is the space between them and shows only under the pointer.',
  use: ['Two or more parts of one screen that people size for themselves: a list and a page, code and its result.', 'A side panel that can be pushed away and brought back.'],
  avoid: ['The parts never need another size. Use a plain layout.', 'A phone. Show one part at a time, with Tabs or a separate page.'],
  variants: [
    {
      id: 'A',
      demo: 'Follow',
      title: 'Bar beside the pointer',
      good: ['Nothing is drawn until the pointer is on the edge.', 'The bar appears where the hand already is.'],
      bad: ['A new user learns about the handle only from the cursor.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Center',
      title: 'Bar in the middle',
      good: ['The bar has one place, so it does not move with the pointer.'],
      bad: ['On a tall edge the bar is far from the pointer and easy to miss.'],
    },
    {
      id: 'C',
      demo: 'Line',
      title: 'One line',
      good: ['Gives all the room to the content.', 'The edge is visible all the time.'],
      bad: ['The parts read as one island, not as separate ones.', 'Every edge adds a line to the screen.'],
    },
  ],
  examples: [
    { demo: 'Sidebar', title: 'A side panel that closes', text: 'Push it below half of its smallest size, press Enter on the edge, or use the button. The page holds the state.' },
    { demo: 'Magnets', title: 'Magnets', text: 'A dragged edge holds lightly at the half, or where snap says, and its bar gets thicker. Alt lets it pass.' },
    { demo: 'Columns', title: 'Three columns', text: 'An edge moves only the two panels beside it. Past the smallest size they resist, and a side panel closes.' },
    { demo: 'Remembered', title: 'Sizes that are kept', text: 'The page gets the new shares when the edge is released, so it can save them.' },
  ],
  parts: [
    {
      name: 'Splitter',
      text: 'The row or the column. It fills its parent, so give the parent a height.',
      props: [
        { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", text: 'Panels side by side, or one above the other.' },
        { name: 'variant', type: "'follow' | 'center' | 'line'", default: "'follow'", text: 'Where the bar stands. Line has no space between the panels.' },
        { name: 'snap', type: 'readonly number[]', default: '[1 / 2]', text: 'Where a dragged edge holds lightly, as shares of its two panels. An empty list turns the magnets off.' },
        { name: 'onSharesChange', type: '(shares: readonly number[]) => void', text: 'Once, when an edge is released or moved with a key. One number for every panel, in the units of share.' },
      ],
    },
    {
      name: 'SplitterPanel',
      text: 'One panel. Its content fills it. The panel is a size container, so the content can follow its width with a container query.',
      props: [
        { name: 'share', type: 'number', default: '1', text: 'Starting size as a part of the whole. A new number moves the panel.' },
        { name: 'min', type: 'number', default: '120', text: 'Smallest size in pixels.' },
        { name: 'collapsible', type: 'boolean', default: 'false', text: 'Lets the panel close when it is pushed below half of its smallest size.' },
        { name: 'collapsed, defaultCollapsed', type: 'boolean', default: 'false', text: 'Controlled or starting state. The neighbor takes the free space and gives it back.' },
        { name: 'onCollapsedChange', type: '(collapsed: boolean) => void', text: 'When the edge closes or opens the panel.' },
      ],
    },
    {
      name: 'SplitterHandle',
      text: 'The edge between two panels. Put one between every two of them.',
      props: [{ name: 'aria-label', type: 'string', required: true, text: 'The name of the panel before the edge.' }],
    },
  ],
  keys: [
    ['Tab', 'Moves to the next edge.'],
    ['Arrow left, Arrow right', '8 pixels. In a column, Arrow up and Arrow down.'],
    ['Shift with an arrow', '80 pixels.'],
    ['Home, End', 'The smallest and the largest size of the panel before the edge.'],
    ['Enter', 'Closes a collapsible panel or brings it back at its last size.'],
    ['Escape', 'During a drag, brings back the sizes from before it.'],
    ['Alt', 'During a drag, turns the magnets off until it goes up.'],
  ],
  pillars: [
    'Space: the gap between cards is the handle, so the layout looks the same with a splitter and without it.',
    'Color: the bar is gray under the pointer and black while it is dragged.',
    'Motion: the sizes follow the pointer without a delay. Past an end the islands give way by a few pixels and spring back.',
    'Size: on a touch screen the area that catches the finger grows to 24 pixels.',
  ],
}

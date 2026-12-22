import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'tabs',
  title: 'Tabs',
  group: 'Navigation',
  summary: 'A few views of one thing in one place. The chosen tab and its view are one sheet, like a folder.',
  use: ['Open files, documents or chapters that people switch, close and open again.', 'Two to six views of the same thing, such as its overview, files and history.', 'Only one view matters at a time.'],
  avoid: [
    'Every view has its own address. Use Nav.',
    'The choice changes a setting, not the content below. Use Toggle group.',
    'People compare the views. Show them one under another.',
  ],
  variants: [
    {
      id: 'A',
      demo: 'FolderLine',
      title: 'Folder with a line',
      good: ['One unbroken line goes around the tab and its view, so it is clear what belongs to what.', 'Reads the same on a page and on a card, in both modes.'],
      bad: ['One more line on a page that already has cards and fields with lines.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'FolderBare',
      title: 'Folder without a line',
      good: ['Quieter: the fill alone joins the tab and its view.'],
      bad: ['On a card the fill is the same as the card, so only a light shadow draws the shape.', 'The corner of the sheet shows a small notch for a moment when the first tab is left.'],
    },
    {
      id: 'C',
      demo: 'Track',
      title: 'Track',
      good: ['The raised pill shows the chosen view at once.', 'Looks and moves like Toggle group and Slider.'],
      bad: ['Heavy above content that already stands on a card.', 'With icons, four tabs no longer fit a phone.'],
    },
    {
      id: 'D',
      demo: 'Line',
      title: 'Line',
      good: ['Light, so it can head a page or a card.', 'The line under the tabs ties them to the content.'],
      bad: ['The chosen view is marked only by a thin line and darker text.'],
    },
  ],
  examples: [
    { demo: 'Unsaved', title: 'Ask before closing', text: 'A dot marks what is not saved. onClose only asks: the page decides, and the tab goes when it leaves the list.' },
    { demo: 'Steps', title: 'Controlled', text: 'The page holds the chosen tab, so a button can move to the next one.' },
    { demo: 'InCard', title: 'In a card', text: 'keepMounted keeps what was typed while another view is shown. A tab can be disabled.' },
  ],
  parts: [
    {
      name: 'Tabs',
      text: 'Holds the chosen view. Takes the props of a native div. Needs value or defaultValue. Anything beside the row, such as a button that opens a file, goes right after TabsList.',
      props: [
        { name: 'variant', type: "'folder' | 'folder-bare' | 'track' | 'line'", default: "'folder'", text: 'A tab joined to its sheet with or without a line, a raised pill in a track, or a line under the text.' },
        { name: 'defaultValue', type: 'string', text: 'The view shown first.' },
        { name: 'value', type: 'string', text: 'The chosen view, when the page holds it.' },
        { name: 'onValueChange', type: '(value: string) => void', text: 'Another view was chosen, also after the chosen tab was closed.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height of a tab, the same scale as a button. The sheet takes its corners from it.' },
      ],
    },
    {
      name: 'TabsList',
      text: 'The row of tabs and the pill. A long row scrolls, fades at the ends and keeps the chosen tab in view.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Names the row for a screen reader.' },
        { name: 'sliding', type: "'stretch' | 'glide' | 'bounce' | 'off'", default: 'inherited', text: 'How the pill travels to the chosen tab.' },
        { name: 'activateOnFocus', type: 'boolean', default: 'false', text: 'The arrows show the view at once, without Enter.' },
        { name: 'loopFocus', type: 'boolean', default: 'true', text: 'After the last tab the arrows go back to the first.' },
      ],
    },
    {
      name: 'Tab',
      text: 'One tab. Takes the props of a native button.',
      props: [
        { name: 'value', type: 'string', required: true, text: 'The view it shows.' },
        { name: 'icon', type: 'ReactNode', text: 'An icon before the name.' },
        { name: 'onClose', type: '() => void', text: 'Shows the cross and lets Delete and the middle button close the tab. The page removes the tab; its neighbour takes over.' },
        { name: 'dirty', type: 'boolean', text: 'A dot in the place of the cross: not saved. Give false to keep the place when nothing can be closed.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the tab and blocks it.' },
      ],
    },
    {
      name: 'TabPanel',
      text: 'The content of one view. In a folder it is the sheet, so no card goes inside, and a CodeBlock fills it.',
      props: [
        { name: 'value', type: 'string', required: true, text: 'The tab it belongs to.' },
        { name: 'keepMounted', type: 'boolean', default: 'false', text: 'Keeps the content in the page while it is hidden.' },
      ],
    },
  ],
  keys: [
    ['Arrow left, Arrow right', 'The previous or the next tab.'],
    ['Home, End', 'The first or the last tab.'],
    ['Enter, Space', 'Shows the view of the focused tab.'],
    ['Delete', 'Closes the focused tab. The next one takes the focus, after the last one the previous.'],
    ['Middle mouse button', 'Closes the tab under the pointer.'],
    ['Mouse wheel', 'Moves a long row sideways.'],
    ['Tab', 'Goes on to the content of the view.'],
  ],
  pillars: [
    'Shape: one radius for the top corners, the feet and the sheet, always a plain circle. The plate under the pointer keeps the same gap from the line and the chosen tab, so its corners are concentric.',
    'Shape: near the edge of the sheet the foot and the corner of the sheet stay two arcs of that radius that touch, so no frame shows a fork.',
    'Sliding: the front edge of the tab arrives in 200 ms and the back edge in 420 ms, so it stretches on the way. The feet ride with the edges.',
    'Size: the plate under the pointer has the height of a button of the same size, and the tab adds the gap of a track around it.',
    'Depth: the tab and the sheet are one raised surface.',
  ],
}

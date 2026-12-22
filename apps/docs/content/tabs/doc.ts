import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'tabs',
  title: 'Tabs',
  group: 'Navigation',
  summary: 'A few views of one thing in one place. The chosen tab and its view are one sheet, like a folder.',
  use: ['Two to six views of the same thing, such as its overview, files and history.', 'Only one view matters at a time.'],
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
      bad: ['On a card the fill is the same as the card, so only a light shadow draws the shape.'],
    },
    {
      id: 'C',
      demo: 'Track',
      title: 'Track',
      good: ['The raised pill shows the chosen view at once.', 'Looks and moves like Toggle group and Slider.'],
      bad: ['Heavy above content that already stands on a card.'],
    },
    {
      id: 'D',
      demo: 'Line',
      title: 'Line',
      good: ['Light, so it can head a page or a card.', 'The line under the tabs ties them to the content.'],
      bad: ['The chosen view is marked only by a thin line and darker text.'],
    },
    {
      id: 'E',
      demo: 'Icons',
      title: 'Track with icons',
      good: ['A view is found by its icon before its name is read.'],
      bad: ['Wider, so four tabs no longer fit a phone.', 'Few views have an obvious icon.'],
    },
  ],
  examples: [
    { demo: 'Steps', title: 'Controlled', text: 'The page holds the chosen tab, so a button can move to the next one.' },
    { demo: 'InCard', title: 'In a card', text: 'keepMounted keeps what was typed while another view is shown. A tab can be disabled.' },
  ],
  parts: [
    {
      name: 'Tabs',
      text: 'Holds the chosen view. Takes the props of a native div.',
      props: [
        { name: 'variant', type: "'folder' | 'folder-bare' | 'track' | 'line'", default: "'folder'", text: 'A tab joined to its sheet with or without a line, a raised pill in a track, or a line under the text.' },
        { name: 'defaultValue', type: 'string', required: true, text: 'The view shown first.' },
        { name: 'value', type: 'string', text: 'The chosen view, when the page holds it.' },
        { name: 'onValueChange', type: '(value: string) => void', text: 'Another view was chosen.' },
      ],
    },
    {
      name: 'TabsList',
      text: 'The row of tabs and the pill.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Names the row for a screen reader.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height of a tab, the same scale as a button.' },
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
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the tab and blocks it.' },
      ],
    },
    {
      name: 'TabPanel',
      text: 'The content of one view.',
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
    ['Tab', 'Goes on to the content of the view.'],
  ],
  pillars: [
    'Size: a tab has the height of a button of the same size.',
    'Shape: the track is concentric with the pill at every corner setting.',
    'Sliding: the front edge of the pill arrives in 200 ms and the back edge in 420 ms, so it stretches on the way.',
    'Depth: a raised pill in a sunken track, the same pair as in Toggle group.',
  ],
}

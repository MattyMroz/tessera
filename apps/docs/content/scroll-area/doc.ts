import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'scroll-area',
  title: 'Scroll area',
  group: 'Layout',
  summary: 'Content that scrolls inside a box, with a thin bar that shows under the pointer and takes no room. The scrolling itself stays native.',
  use: ['A side column, a panel or a card whose content can outgrow it.', 'A strip of tags or pages wider than the screen.'],
  avoid: ['The whole page. Let the window scroll.', 'A popup menu. Menu and Select scroll on their own.', 'A few lines more than fit. Make the box higher.'],
  variants: [
    {
      id: 'A',
      demo: 'Thin',
      title: 'Thin',
      good: ['Shows at once under the pointer and fades out slowly.', 'One width, so nothing jumps when the pointer reaches the bar.'],
      bad: ['Without a mouse over it nothing but the faded edge says there is more.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Grow',
      title: 'Grows under the pointer',
      good: ['Easier to aim at and to drag in a long list.'],
      bad: ['The bar changes its width when the pointer only passes by.'],
    },
    {
      id: 'C',
      demo: 'Always',
      title: 'Always there',
      good: ['Says at first sight that there is more, and how much.'],
      bad: ['One more thing on the screen all the time, in every scrolling box.'],
    },
  ],
  examples: [
    { demo: 'SideColumn', title: 'A side column', text: 'It fills the box around it. The side padding belongs to the content, so the bar lies beside the rows, not on them.' },
    { demo: 'Strip', title: 'A strip', text: 'The wheel of a mouse moves it sideways; at its end the page scrolls on.' },
    { demo: 'BothWays', title: 'Both ways', text: 'Two bars that never meet in the corner.' },
  ],
  parts: [
    {
      name: 'ScrollArea',
      text: 'A named region that scrolls. ref, onScroll and other props of a div go to the element that scrolls.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Names the region. It takes the focus when it scrolls, so it needs a name.' },
        { name: 'orientation', type: "'vertical' | 'horizontal' | 'both'", default: "'vertical'", text: 'Which way it scrolls. The other way never gets a bar.' },
        { name: 'bar', type: "'thin' | 'grow' | 'always'", default: "'thin'", text: 'Shows under the pointer, also grows there, or stays.' },
        { name: 'maxHeight', type: 'number', text: 'Height in pixels at which it starts to scroll. Without it the area fills the element around it.' },
        { name: 'fade', type: 'boolean', default: 'true', text: 'Fades the content at an edge with more behind it. An area that scrolls both ways has no fade.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Width of the bar and the shortest thumb.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Focuses the area, only when there is something to scroll.'],
    ['Arrow keys', 'Scroll by a line.'],
    ['Page up, Page down, Space', 'Scroll by a page.'],
    ['Home, End', 'The start or the end.'],
  ],
  pillars: [
    'Space: the bar lies 4 px from the edge on the padding, so both sides of the content stay equal.',
    'Shape: right in a card the area runs to the edges of the card, and the bar stops before its round corners.',
    'Motion: the bar shows in one frame and fades out in 800 ms. The browser moves it along with the content, no script runs while scrolling.',
    'Size: the bar is as thick as the rail of a control of the same size, with 12 px to grab.',
  ],
}

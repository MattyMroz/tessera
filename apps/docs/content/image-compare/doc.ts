import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'image-compare',
  title: 'Image compare',
  group: 'Display',
  summary: 'Two pictures of one size in one place. Drag the edge between them, or hold to see the other one.',
  use: ['A page before and after translation or cleaning.', 'A photo before and after a change.'],
  avoid: ['Two different pictures. Put them side by side.', 'More than two. Use Carousel.'],
  variants: [
    { id: 'A', demo: 'Slide', title: 'Drag the edge', good: ['Both are seen at once, and the edge goes exactly where it is needed.'], bad: ['The edge cuts a word in half.'], pick: true },
    { id: 'B', demo: 'Hold', title: 'Hold to see the other', good: ['The same place, whole: the best way to compare a text in a bubble.', 'Space does the same as the mouse.'], bad: ['Only one is seen at a time, and nobody guesses it without the label.'] },
  ],
  examples: [],
  parts: [
    {
      name: 'ImageCompare',
      text: 'The frame with both pictures. They need the same proportions.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'What is compared.' },
        { name: 'before, after', type: '{ src, alt, label? }', required: true, text: 'The two pictures. A label stands in the corner as long as its picture is seen.' },
        { name: 'variant', type: "'slide' | 'hold'", default: "'slide'", text: 'Drag, or press and hold.' },
        { name: 'defaultShare', type: 'number', default: '50', text: 'How much of the first picture is seen at the start, in percent.' },
      ],
    },
  ],
  keys: [['Arrows', 'Move the edge by 1 %.'], ['Page Up, Page Down', 'Move it by 10 %.'], ['Home, End', 'One whole picture or the other.'], ['Space, held', 'Shows the other picture, in the hold variant.']],
  pillars: ['Motion: the edge stays under the pointer. Only translate changes, so nothing is laid out again.', 'Shape: the frame has the corner of a surface.'],
}

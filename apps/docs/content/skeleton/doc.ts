import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'skeleton',
  title: 'Skeleton',
  group: 'Feedback',
  summary: 'A stand-in with the exact size of the content it waits for. One light passes over all of it, and nothing moves when the content arrives.',
  use: ['Content that loads into a known place: a card, a list, a page.', 'A wait longer than a blink, up to about ten seconds.'],
  avoid: ['A wait inside a button or a line. Use Spinner.', 'A task with a measure. Use Progress.', 'Nothing will come, because there is nothing. Use Empty state.'],
  variants: [
    {
      id: 'A',
      demo: 'Sweep',
      title: 'Passing light',
      good: ['Seen at once, also from the corner of the eye.', 'One light over all bars ties them into one thing that is loading.'],
      bad: ['Needs an even background under the bars.', 'Many of them on one page get busy.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Pulse',
      title: 'Pulse',
      good: ['Calmer on a page with many placeholders.', 'Works on any background.'],
      bad: ['Easier to miss, so it can look like a page that stopped.'],
    },
  ],
  examples: [
    { demo: 'Load', title: 'From waiting to content', text: 'Press Load. The text takes the place of its bars line by line, and the buttons below stay where they are.' },
    { demo: 'Pages', title: 'A grid of pages', text: 'A block fills the box you give it. The light passes over the whole grid.' },
  ],
  parts: [
    {
      name: 'Skeleton',
      text: 'The area that loads. While it does, nobody can read, click or focus what is inside.',
      props: [
        { name: 'loading', type: 'boolean', required: true, text: 'Shows the stand-in, or the content.' },
        { name: 'variant', type: "'sweep' | 'pulse'", default: "'sweep'", text: 'A light that passes over the whole area, or a slow change of strength.' },
      ],
    },
    {
      name: 'SkeletonText',
      text: 'A text. Goes inside Text or Heading, so the bars get their font size and line height.',
      props: [
        { name: 'children', type: 'ReactNode', text: 'The text. While loading, give an example of the same length: each line gets a bar as wide as the line.' },
        { name: 'lines', type: 'number', default: '1', text: 'Number of lines when there is no text yet. The last of several is shorter.' },
      ],
    },
    {
      name: 'SkeletonCircle',
      text: 'A circle around an avatar or an icon.',
      props: [
        { name: 'children', type: 'ReactNode', text: 'The content. Its size is the size of the circle.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Diameter when there is no content: 16, 20, 24, 28 and 36 px.' },
      ],
    },
    {
      name: 'SkeletonBlock',
      text: 'A picture, a map, a chart.',
      props: [{ name: 'children', type: 'ReactNode', text: 'The content. Without it the block fills the box around it.' }],
    },
  ],
  keys: [],
  pillars: [
    'Type: a bar is as tall as a capital letter and stands on the line of the text, in any font size.',
    'Motion: the shared sweep or the shared pulse, 1.2 s, on the compositor. Both stop when motion is reduced.',
    'State: the bars have the same ink as the track of Progress.',
    'Depth: the light is a veil in the color of the surface, so only the bars shine and the gaps stay as they are.',
    'Shape: a block has the corners of a button.',
  ],
}

import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'tooltip',
  title: 'Tooltip',
  group: 'Overlays',
  summary: 'The name of a control on hover and on focus; in a bar one bubble slides from button to button.',
  use: ['The name of a button that holds only an icon.', 'A shortcut or a state next to a button people already know.'],
  avoid: [
    'Anything people need to finish the task. A finger never opens a tooltip.',
    'A repeat of the text already on the button.',
    'Links, buttons or fields inside. The bubble cannot be reached. Use Popover.',
  ],
  variants: [
    {
      id: 'A',
      demo: 'Capsule',
      title: 'Capsule',
      good: ['Small and calm: lower than the button, without an arrow.', 'It travels from button to button in one piece, and the new name comes in at its full size, so no letter is squeezed.', 'Comes and goes the same way, 4 px towards the button.'],
      bad: ['In a dense bar only its place says which button it names.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Grows',
      title: 'Bubble that grows',
      good: ['The arrow points at the button.', 'The front edge goes first and the back edge follows, like the pill of a toggle group.'],
      bad: ['As tall as the button, so it is heavy above small icons.', 'The letters are squeezed for a moment on the way.'],
    },
    {
      id: 'C',
      demo: 'Slides',
      title: 'Bubble that slides',
      good: ['The text keeps its size when the bubble comes in.', 'Shows the side it comes from.'],
      bad: ['4 px of travel is little under a bubble this large.'],
    },
    {
      id: 'D',
      demo: 'AtOnce',
      title: 'Stands at once',
      good: ['The fastest to read.'],
      bad: ['A dark capsule in a single frame pulls the eye like an error.'],
    },
  ],
  examples: [
    { demo: 'Shortcut', title: 'With a shortcut', text: 'Teaches the key at the moment people look for the action.' },
    { demo: 'Rail', title: 'A tool rail', text: 'In a vertical bar the bubble stands on the right and slides up and down.' },
    { demo: 'Sides', title: 'Sides', text: 'Where there is no room on the wanted side, the bubble opens on the opposite one.' },
  ],
  parts: [
    {
      name: 'Tooltip',
      text: 'Wraps one button or link and adds the bubble. Give a button with only an icon its own aria-label.',
      props: [
        { name: 'content', type: 'ReactNode', required: true, text: 'The text of the bubble.' },
        { name: 'variant', type: "'capsule' | 'bubble'", default: "'capsule'", text: 'A small capsule, or a bubble as tall as a button. In a bar the setting of the bar counts.' },
        { name: 'side', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", text: 'Where the bubble stands. In a bar the side of the bar counts.' },
        { name: 'arrow', type: 'boolean', default: "only 'bubble'", text: 'Draws the arrow. In a bar the setting of the bar counts.' },
        { name: 'appear', type: "'grow' | 'slide' | 'fade' | 'none'", default: "'slide', 'grow'", text: 'How the first one comes in: a capsule slides, a bubble grows. In a bar the setting of the bar counts.' },
        { name: 'children', type: 'ReactElement', required: true, text: 'The control. It has to take a ref and the props of a native element.' },
      ],
    },
    {
      name: 'TooltipBar',
      text: 'Lays its buttons out in a row or a column and gives them one bubble.',
      props: [
        { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", text: 'A row or a column.' },
        { name: 'variant', type: "'capsule' | 'bubble'", default: "'capsule'", text: 'The look of the one bubble of the bar.' },
        { name: 'side', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top', 'right'", text: 'Where the bubble stands: above a row, to the right of a column.' },
        { name: 'arrow', type: 'boolean', default: "only 'bubble'", text: 'Draws the arrow.' },
        { name: 'appear', type: "'grow' | 'slide' | 'fade' | 'none'", default: "'slide', 'grow'", text: 'How the bubble comes in when none was shown before.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Goes to the button and shows its bubble at once.'],
    ['Escape', 'Hides the bubble. The focus stays.'],
    ['Enter, Space', 'Presses the button and hides the bubble.'],
  ],
  pillars: [
    'Size: the capsule takes the size one step below its button. The bubble is as tall as the button.',
    'Motion: the first one waits 400 ms, the next one opens at once for 400 ms after it. The old name fades in 50 ms, the new one is full after 200 ms.',
    'Sliding: the capsule travels in one piece in 320 ms. The front edge of the bubble goes first and the back edge follows it.',
    'Color: the opposite of the mode, black on a light page and white on a dark one.',
  ],
}

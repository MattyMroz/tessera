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
      demo: 'Grows',
      title: 'Grows out of the button',
      good: ['The bubble starts at the arrow, so the eye knows which button it belongs to.', 'Reads as one gesture with the squish of the button.'],
      bad: ['The text changes its size for 100 ms.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Slides',
      title: 'Slides away from the button',
      good: ['The text keeps its size from the first frame.', 'Shows the side it comes from.'],
      bad: ['4 px of travel is little: with a glance elsewhere it reads as a fade.'],
    },
    {
      id: 'C',
      demo: 'Fades',
      title: 'Fades in on its place',
      good: ['The calmest: nothing moves.', 'Good for a bar used all day.'],
      bad: ['Nothing ties the bubble to its button but the arrow.'],
    },
    {
      id: 'D',
      demo: 'AtOnce',
      title: 'Stands at once',
      good: ['The fastest to read.'],
      bad: ['A black bubble in a single frame pulls the eye like an error.'],
    },
  ],
  examples: [
    { demo: 'Plain', title: 'Without an arrow', text: 'Quieter and closer to the button. In a dense bar it takes a moment to see which button it names.' },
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
        { name: 'side', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", text: 'Where the bubble stands. In a bar the side of the bar counts.' },
        { name: 'arrow', type: 'boolean', default: 'true', text: 'Draws the arrow. In a bar the setting of the bar counts.' },
        { name: 'appear', type: "'grow' | 'slide' | 'fade' | 'none'", default: "'grow'", text: 'How the first bubble comes in. In a bar the setting of the bar counts.' },
        { name: 'children', type: 'ReactElement', required: true, text: 'The control. It has to take a ref and the props of a native element.' },
      ],
    },
    {
      name: 'TooltipBar',
      text: 'Lays its buttons out in a row or a column and gives them one bubble.',
      props: [
        { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", text: 'A row or a column.' },
        { name: 'side', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top', 'right'", text: 'Where the bubble stands: above a row, to the right of a column.' },
        { name: 'arrow', type: 'boolean', default: 'true', text: 'Draws the arrow.' },
        { name: 'appear', type: "'grow' | 'slide' | 'fade' | 'none'", default: "'grow'", text: 'How the bubble comes in when none was shown before.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Goes to the button and shows its bubble at once.'],
    ['Escape', 'Hides the bubble. The focus stays.'],
    ['Enter, Space', 'Presses the button and hides the bubble.'],
  ],
  pillars: [
    'Size: the bubble is as tall as a button of the same size.',
    'Motion: the first bubble waits 400 ms, the next one opens at once for 400 ms after it.',
    'Sliding: in a row the front edge of the bubble goes first and the back edge follows it, like the pill of a toggle group. In a column it travels rigid.',
    'Color: the opposite of the mode, black on a light page and white on a dark one.',
  ],
}

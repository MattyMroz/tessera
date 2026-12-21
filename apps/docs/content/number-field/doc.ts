import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'number-field',
  title: 'Number field',
  group: 'Inputs',
  summary: 'An exact number that you drag sideways or type. The whole field is the handle.',
  use: ['A number that is tuned by eye and sometimes typed: a position, a size, an angle.', 'Many numbers side by side, as in the panel of a design tool.'],
  avoid: ['The place in the range matters more than the number. Use Slider.', 'Digits that are not an amount, such as a phone number or a code. Use Input.'],
  variants: [
    {
      id: 'A',
      demo: 'Plain',
      title: 'Field',
      good: ['The letter inside saves a line of labels.', 'Looks and measures like every other field.'],
      bad: ['Does not show how far the number can go.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Filled',
      title: 'Field with a fill',
      good: ['Shows where the number stands between its two ends.', 'The edge of the fill stays under the pointer.'],
      bad: ['Needs both ends of the range.', 'A long range moves in big jumps, so the exact number has to be typed.'],
    },
    {
      id: 'C',
      demo: 'Inline',
      title: 'Text until you point at it',
      good: ['The calmest one, for a list of settings.'],
      bad: ['Nothing says that the number can be changed until the pointer is on it.', 'Weak on a touch screen, where there is no pointer.'],
    },
  ],
  examples: [
    { demo: 'Proportions', title: 'Two fields, one value', text: 'The page holds the width. Dragging either field changes both numbers.' },
    { demo: 'Labelled', title: 'With a label', text: 'Inside Field the label names the number. The step sets how many decimals it shows.' },
    { demo: 'Sizes', title: 'Sizes', text: 'The five heights of every control.' },
  ],
  parts: [
    {
      name: 'NumberField',
      text: 'One number. Takes the props of an input, except its type, role and size.',
      props: [
        { name: 'value, defaultValue', type: 'number', default: 'min or 0', text: 'Controlled or starting value.' },
        { name: 'onValueChange', type: '(value: number) => void', text: 'Every change, also while dragging.' },
        { name: 'onValueCommit', type: '(value: number) => void', text: 'Once, when a drag ends, a typed number is confirmed or a key is pressed.' },
        { name: 'min, max', type: 'number', text: 'Ends of the range. A drag past an end stretches the field and springs back.' },
        { name: 'step', type: 'number', default: '1', text: 'Distance between two values and the number of decimals.' },
        { name: 'start', type: 'ReactNode', text: 'An icon or a letter before the number.' },
        { name: 'unit', type: 'string', text: 'Text after the number. A screen reader reads it with the number.' },
        { name: 'fill', type: 'boolean', default: 'false', text: 'Fills the field up to the value. Needs min and max.' },
        { name: 'variant', type: "'field' | 'inline'", default: "'field'", text: 'Inline is plain text with a plate only under the pointer.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height, text and icon together.' },
        { name: 'aria-label', type: 'string', text: 'The name of the field. Not needed inside Field with a label.' },
      ],
    },
  ],
  keys: [
    ['Arrow up, Arrow down', 'One step.'],
    ['Shift with an arrow', 'Ten steps.'],
    ['Page up, Page down', 'Ten steps.'],
    ['Enter', 'Confirms the typed number and leaves the field.'],
    ['Escape', 'Brings back the number from before the edit or the drag.'],
  ],
  pillars: [
    'Size: the height, the text and the icon of Input. The width holds the longest number of the range, so it never jumps.',
    'Type: digits of equal width, and the letter, the number and the unit stand on one baseline.',
    'State: the plate of a field at rest, one step darker under the pointer and two while it is dragged.',
    'Motion: one pixel is one step, with Shift ten. Past an end the field gives way by a few pixels and springs back.',
  ],
}

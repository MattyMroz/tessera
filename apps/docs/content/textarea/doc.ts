import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'textarea',
  title: 'Textarea',
  group: 'Inputs',
  summary: 'Several lines of text. The field grows with the text, line by line, up to the number of lines you allow.',
  use: ['Free text of more than one sentence: notes, a comment, a prompt.', 'The person has to see the whole text while writing it.'],
  avoid: ['One line. Use Input.', 'Text with headings, bold words or links: it holds plain text only.'],
  variants: [
    {
      id: 'A',
      demo: 'Limited',
      title: 'Grows, then scrolls',
      good: ['A short note is visible in full.', 'A long one stops at your number of lines, so the rest of the page stays in place.'],
      bad: ['A long text is read through a small window.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Free',
      title: 'Grows without a limit',
      good: ['The whole text is always visible, with nothing to scroll inside the page.'],
      bad: ['A pasted chapter pushes everything below it off the screen.'],
    },
    {
      id: 'C',
      demo: 'Small',
      title: 'Small text',
      good: ['Holds more words in a narrow side panel.'],
      bad: ['Text of 11 px is tiring in anything longer than a remark.'],
    },
  ],
  examples: [
    { demo: 'Counter', title: 'A limit of characters', text: 'Writing past the limit is allowed. The border turns red and the error says how much to cut.' },
    { demo: 'Comment', title: 'A comment with a button', text: 'Enter starts a new line, Ctrl and Enter send. The button waits for the first letter.' },
  ],
  parts: [
    {
      name: 'Textarea',
      text: 'A native textarea, three lines high when empty and as wide as its place. Takes every other prop of a textarea.',
      props: [
        { name: 'maxRows', type: 'number', text: 'Lines after which the text scrolls. Without it the field grows with no limit.' },
        { name: 'value, defaultValue', type: 'string', text: 'Controlled or starting text.' },
        { name: 'onChange', type: '(event: ChangeEvent) => void', text: 'Every change, as in a native textarea.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Text and padding, the same scale as an input.' },
        { name: 'aria-label', type: 'string', text: 'Name for a screen reader. Not needed next to a FieldLabel.' },
        { name: 'readOnly', type: 'boolean', default: 'false', text: 'The text can be selected and copied, not changed.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the field and takes it out of the tab order.' },
      ],
    },
  ],
  keys: [
    ['Enter', 'Starts a new line.'],
    ['Tab', 'Leaves the field. It never writes a tab.'],
  ],
  pillars: [
    'Size: a new line changes the height in one frame, so the text never waits for an animation.',
    'Shape: the corners of a one-line field, so an input and a textarea look like one family.',
    'Space: the first line stands as far from the top as from the side.',
    'State: the fill, the ring and the red border of an input.',
  ],
}

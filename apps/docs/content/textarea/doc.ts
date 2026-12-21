import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'textarea',
  title: 'Textarea',
  group: 'Inputs',
  summary: 'A field for several lines of text: it grows as you write, and a pull at its corner makes it as tall as you like.',
  use: ['Free text of more than one sentence: notes, a comment, a prompt.', 'The person has to see the whole text while writing it.'],
  avoid: ['One line. Use Input.', 'Text with headings, bold words or links: it holds plain text only.'],
  variants: [
    {
      id: 'A',
      demo: 'Growing',
      title: 'Grows with the text',
      good: ['Nothing to operate: every new line makes the field taller.', 'A long text stops at your number of lines and scrolls, so the rest of the page stays in place.'],
      bad: ['Past that number the text is read through a small window, and the person cannot make it bigger.'],
    },
    {
      id: 'B',
      demo: 'Pulled',
      title: 'With a handle',
      good: ['Pull the corner to any height. The edge stays under the pointer.', 'Grows with the text until someone pulls it, and again after a double click.'],
      bad: ['One more stop of the Tab key in every field.'],
      pick: true,
    },
    {
      id: 'C',
      demo: 'Counted',
      title: 'With a counter',
      good: ['Shows how much room is left: gray, orange in the last tenth, red past the limit.', 'Writing past the limit is allowed, so a pasted text is never cut in silence.'],
      bad: ['A number that changes with every letter takes the eye off the text.'],
    },
  ],
  examples: [
    { demo: 'TooLong', title: 'Past the limit', text: 'The border and the counter turn red, and the error beside the counter says how much to cut.' },
    { demo: 'Words', title: 'Words in the counter', text: 'The library writes numbers only. Your format adds the words, in the language of the app.' },
    { demo: 'Comment', title: 'A comment with a button', text: 'Enter starts a new line, Ctrl and Enter send. The button waits for the first letter.' },
  ],
  parts: [
    {
      name: 'Textarea',
      text: 'A native textarea, three lines high when empty and as wide as its place. Takes every other prop of a textarea.',
      props: [
        { name: 'maxRows', type: 'number', text: 'Lines after which the text scrolls and the handle stops. Without it there is no limit.' },
        { name: 'resizable', type: 'boolean', default: 'false', text: 'Adds a handle in the bottom corner that changes the height.' },
        { name: 'resizeLabel', type: 'string', text: 'Tooltip of the handle and its name for a screen reader. Required with resizable.' },
        { name: 'limit', type: 'number', text: 'Adds a counter under the field. Past the limit the field is invalid, but nothing is cut.' },
        { name: 'formatCount', type: '(count: number, limit: number) => string', default: "'5 / 10'", text: 'Your own text of the counter.' },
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
    ['Tab', 'Leaves the field, first to its handle. It never writes a tab.'],
    ['Arrow up, Arrow down', 'On the handle: one line less or more.'],
    ['Home, End', 'On the handle: the least lines, and the most when maxRows is set.'],
    ['Enter, Space', 'On the handle: back to the height of the text.'],
  ],
  pillars: [
    'Size: a new line or a pull changes the height in one frame, so nothing waits for an animation.',
    'Shape: the corners of a one-line field, so an input and a textarea look like one family.',
    'Space: the first line stands as far from the top as from the side, and the handle keeps to the corner outside the text.',
    'State: the fill, the focus and the red border of an input. The handle is gray until the pointer comes.',
  ],
}

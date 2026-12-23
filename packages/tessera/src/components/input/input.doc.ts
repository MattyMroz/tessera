import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Input',
  group: 'Fields',
  summary: 'One line to write in. Its letters stand on the same line as the label of a button beside it.',
  inRow: true,
  parts: {
    Input: {
      label: 'The name for screen readers, when no Field gives it.',
      type: 'What is written, so that a phone shows the right keyboard and the browser checks the address.',
      icon: 'An icon at the start.',
      end: 'A unit in words, or one small button.',
      placeholder: 'A short example of the value. It never replaces the name.',
      value: 'The text, when the app keeps it.',
      defaultValue: 'The text at the start, when the field keeps it itself.',
      onValueChange: 'Runs with the new text after every change.',
      name: 'The name under which a form sends the text.',
      required: 'The form does not go without it.',
      readOnly: 'The text can be read and copied, not changed.',
      disabled: 'Takes the field out of use.',
    },
  },
  examples: [
    { demo: 'Ends', title: 'Icons, units and buttons', text: 'A small button stands as far from the side as from the top and the bottom.' },
    { demo: 'BesideButtons', title: 'Beside buttons', text: 'In a row every field is equally wide, so nothing moves while you write. In a column it takes the whole width.' },
    { demo: 'Extremes', title: 'Edges', text: 'An address that does not fit, a long hint and fields that are off.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Comes to the field and selects its text.' },
    { keys: 'Enter', does: 'Sends the form.' },
  ],
  sources: [
    { title: 'Buninux on the parts of a field', url: 'https://x.com/buninux/status/2127691969023611068', took: 'The icon is as high as the line of the text.' },
    { title: 'uiarc input', url: 'https://uiarc.dev/components/input', took: 'A grey field without a border.' },
  ],
}

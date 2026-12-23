import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Field',
  group: 'Fields',
  summary: 'A control with its name, a hint and a place for a mistake.',
  inRow: false,
  parts: {
    Field: {
      label: 'The name over the control. A click on it goes to the control.',
      end: 'A word or a number at the end of the line of the name.',
      hint: 'What to write, or what happens then.',
      error: 'What is wrong. It takes the place of the hint, so nothing under the field moves.',
      validate: 'Checks the value and gives back the words of the mistake, or null.',
      aside: 'The name stands beside the control where there is room for both.',
      name: 'The name under which a form sends the value.',
      disabled: 'Takes everything in the field out of use, also a button beside the control.',
      children: 'One control, or a row of them.',
    },
  },
  examples: [
    { demo: 'Checked', title: 'Checked when you leave', text: 'The browser checks the address, the app checks the rest, and the words stand under the field.' },
    { demo: 'Aside', title: 'The name beside', text: 'All controls start on one line. In a narrow card the names go back above.' },
    { demo: 'OverARow', title: 'Over a row', text: 'The name stands over the whole row, so the button is level with the field.' },
    { demo: 'Extremes', title: 'Edges', text: 'A long name, a long mistake and a field that is off.' },
  ],
  keyboard: [{ keys: 'Tab', does: 'Comes to the control.' }],
  sources: [
    { title: 'uiarc form field', url: 'https://uiarc.dev/components/form-field', took: 'The mistake and the hint share one place.' },
    { title: 'Base UI field', url: 'https://base-ui.com/react/components/field', took: 'Names, descriptions and the words of the browser.' },
  ],
}

import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'field',
  title: 'Field',
  group: 'Inputs',
  summary: 'A name, a hint, a control and its error in one piece. In a wide card the name stands beside the control, in a narrow one above it.',
  use: ['Every control of a form or of a settings card that needs a name on the screen.', 'A value that can be wrong: the error stands right under its control.'],
  avoid: ['A search in a toolbar. An Input with aria-label is enough.', 'A Checkbox or a Switch that stands alone. It carries its own label.'],
  variants: [
    {
      id: 'A',
      demo: 'Beside',
      title: 'Name beside the control',
      good: ['Settings read like a list: names on the left, values on the right.', 'Fields of one card share their columns, so the controls line up.'],
      bad: ['Needs 400 px. In less room the name moves above by itself.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Above',
      title: 'Name above the control',
      good: ['Fits any width and any length of the name.', 'The control gets the full width, good for long values.'],
      bad: ['The same form is over one and a half times as tall.'],
    },
  ],
  examples: [
    { demo: 'Wrong', title: 'Error', text: 'Here the page decides what is wrong. The error goes away when the address is complete.' },
    { demo: 'Check', title: 'Checked on the way out', text: 'The Field checks the value when the person leaves it, not while writing. validate returns the text of the error.' },
    { demo: 'Locked', title: 'Disabled', text: 'One prop on the Field dims the name, the hint and the control.' },
    { demo: 'Form', title: 'In a form', text: 'Send it empty to see the error. noValidate turns off the bubble of the browser, and the page asks the Field to check itself.' },
  ],
  parts: [
    {
      name: 'Field',
      text: 'Holds the parts in this order: label, description, control, error.',
      props: [
        { name: 'validate', type: '(value: unknown) => string | null', text: 'Your own check. It may also return a list of errors or a promise.' },
        { name: 'validationMode', type: "'onBlur' | 'onChange' | 'onSubmit'", default: "'onBlur'", text: 'When the value is checked.' },
        { name: 'invalid', type: 'boolean', text: 'Marks the value as wrong when you check it yourself.' },
        { name: 'actionsRef', type: 'RefObject<{ validate: () => void }>', text: 'validate() checks the value on demand, such as when a form is sent.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Turns off the control and dims all parts.' },
        { name: 'name', type: 'string', text: 'Name of the value in a sent form.' },
      ],
    },
    {
      name: 'FieldLabel',
      text: 'The name. A click on it moves the focus to the control.',
      props: [{ name: 'children', type: 'ReactNode', text: 'The name of the control.' }],
    },
    {
      name: 'FieldDescription',
      text: 'A hint in smaller, quieter text. A screen reader reads it with the control.',
      props: [{ name: 'children', type: 'ReactNode', text: 'The hint.' }],
    },
    {
      name: 'FieldError',
      text: 'Appears only while the value is wrong, and is read out at that moment.',
      props: [
        { name: 'children', type: 'ReactNode', text: 'Your text. Without it the message comes from validate or from the browser.' },
        { name: 'match', type: 'boolean | keyof ValidityState', text: 'Shows this text only for one kind of error, such as valueMissing.' },
      ],
    },
  ],
  keys: [['Tab', 'Moves to the control. Leaving it checks the value.']],
  pillars: [
    'Space: the parts of one field stand closer together than two fields, so it is clear what belongs together.',
    'Size: the name shares one line with the text of its control.',
    'Type: the hint and the error share the smaller text, so an error does not shout.',
    'State: one red for the border of the control and for its error.',
  ],
}

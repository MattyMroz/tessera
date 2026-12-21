import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'input',
  title: 'Input',
  group: 'Inputs',
  summary: 'One line of text in a calm fill without a border. The border appears only when the value is wrong.',
  use: ['A short answer: a name, an address, a title.', 'A search or a filter over a list.'],
  avoid: ['Several lines. Use Textarea.', 'One of a few known answers. Use Select or Toggle group.', 'A number that goes up and down in steps. Use Number field.'],
  variants: [
    {
      id: 'A',
      demo: 'Plain',
      title: 'Text alone',
      good: ['The calmest one: even a long form stays quiet.', 'The whole width belongs to the value.'],
      bad: ['Needs a label next to it, because the field itself says nothing.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Icon',
      title: 'Icon in front',
      good: ['Says what belongs here before anyone reads the label.', 'Good for one field alone, such as a search.'],
      bad: ['In a form every icon is one more thing to look at.'],
    },
    {
      id: 'C',
      demo: 'Action',
      title: 'Button at the end',
      good: ['Show, clear or copy stands right where the text is.'],
      bad: ['Takes room from the value, so it needs a wider field.', 'One more stop for the Tab key.'],
    },
  ],
  examples: [
    { demo: 'Clear', title: 'Search with a clear button', text: 'The button appears with the first letter and gives the focus back to the field.' },
    { demo: 'Invite', title: 'Next to a button', text: 'A field and a button of one size have one height. Enter sends the form.' },
    { demo: 'States', title: 'Wrong, locked, disabled', text: 'A wrong value gets a red border, a read-only one keeps the fill, a disabled one dims.' },
    { demo: 'Sizes', title: 'Sizes', text: 'Five heights shared by every control: 16, 20, 24, 28 and 36 px.' },
  ],
  parts: [
    {
      name: 'Input',
      text: 'A native input with one shape around the text, the icon and the button. Takes every other prop of an input.',
      props: [
        { name: 'value, defaultValue', type: 'string', text: 'Controlled or starting text.' },
        { name: 'onValueChange', type: '(value: string) => void', text: 'The new text, after every change.' },
        { name: 'type', type: 'string', default: "'text'", text: 'Any text type of a native input: email, url, password, search.' },
        { name: 'start, end', type: 'ReactNode', text: 'What stands before and after the text: an icon, a Kbd or a small Button.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height, text and icons together.' },
        { name: 'aria-label', type: 'string', text: 'Name for a screen reader. Not needed next to a FieldLabel.' },
        { name: 'aria-invalid', type: 'boolean', default: 'false', text: 'Draws the red border. A Field sets it by itself.' },
        { name: 'readOnly', type: 'boolean', default: 'false', text: 'The text can be selected and copied, not changed.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the field and takes it out of the tab order.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Enters the field and selects its text.'],
    ['Enter', 'Sends the form around the field.'],
  ],
  pillars: [
    'Size: the height of a button of the same size, so both stand in one row.',
    'Shape: a capsule at full corners. Text keeps 16 px from its edge, an icon 10 px.',
    'State: rest, hover and press are three steps of one ink.',
    'Focus: a thin line and a soft glow around the whole field with its icon and button, also after a click.',
  ],
}

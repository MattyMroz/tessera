import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'inline-edit',
  title: 'Inline edit',
  group: 'Inputs',
  summary: 'Text that becomes a field in its own place. Between reading and writing the letters do not move by a pixel.',
  use: ['The title of a page, a card or a document.', 'A value in a panel of properties.', 'A name in a list or a table, changed with a double click.'],
  avoid: ['A form with many answers sent at once. Use Input.', 'A number. Use Number field with variant="inline".', 'A choice from a list. Use Select.'],
  variants: [
    {
      id: 'A',
      demo: 'Plain',
      title: 'Text alone',
      good: ['Reads as plain text, so a page full of them stays calm.', 'One click puts the caret where you pointed.'],
      bad: ['Nothing says that the text can be changed until the pointer is on it.', 'Weak on a touch screen, where there is no pointer.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'WithButtons',
      title: 'Pencil, check and cross',
      good: ['Says that the text can be changed, also on a touch screen.', 'Saving and giving up are two clear buttons.'],
      bad: ['A pencil next to every text makes a page restless.', 'Keeps room for two buttons after the text.'],
    },
    {
      id: 'C',
      demo: 'DoubleClick',
      title: 'Double click',
      good: ['Leaves the single click to the row, for choosing it.', 'Known from file managers and spreadsheets.'],
      bad: ['Hidden, so the row needs a menu or a key that starts it too.'],
    },
  ],
  examples: [
    { demo: 'Files', title: 'Renaming files', text: 'Double click a name, or pick Rename in the menu. The name is selected without its extension, so typing leaves .psd alone.' },
    { demo: 'Note', title: 'Many lines', text: 'Shift with Enter starts a new line, Enter saves. The box grows with the text.' },
    { demo: 'InSentence', title: 'In a sentence', text: 'It takes the font, the size and the color of the text around it, and the words after it make room.' },
  ],
  parts: [
    {
      name: 'InlineEdit',
      text: 'One text. It takes its font from the Heading, the Text or the cell it stands in. Every other prop of an input reaches the input.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'What the text is, for a screen reader. Not needed next to a FieldLabel.' },
        { name: 'placeholder', type: 'string', required: true, text: 'Stands in the place of an empty text, which would be invisible otherwise.' },
        { name: 'value, defaultValue', type: 'string', text: 'Controlled or starting text.' },
        { name: 'onValueChange', type: '(value: string) => void', text: 'Once, when a changed text is saved. Spaces at both ends are cut off.' },
        { name: 'required', type: 'boolean', default: 'false', text: 'Saving an empty text brings back the old one.' },
        { name: 'multiline', type: 'boolean', default: 'false', text: 'The text wraps and can have many lines. Without it a long text ends with an ellipsis.' },
        { name: 'align', type: "'start' | 'end'", default: "'start'", text: 'End for a value at the end of a row.' },
        { name: 'trigger', type: "'click' | 'double-click'", default: "'click'", text: 'What starts the editing.' },
        { name: 'editing, onEditingChange', type: 'boolean, (editing: boolean) => void', text: 'Starts the editing from a menu or a key. Only with trigger="double-click".' },
        { name: 'fileName', type: 'boolean', default: 'false', text: 'Selects the name without its extension when the editing starts.' },
        { name: 'variant', type: "'plain' | 'buttons'", default: "'plain'", text: 'Buttons adds a pencil, and a check with a cross while editing.' },
        { name: 'labels', type: '{ edit: string, save: string, cancel: string }', text: 'Names of the three buttons. Only with variant="buttons".' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: "'sm'", text: 'Size of the buttons. The text itself has the size of the text around it.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Enters the text and selects it.'],
    ['Enter', 'Saves and leaves the field.'],
    ['Shift Enter', 'Starts a new line. Only with multiline.'],
    ['Escape', 'Brings back the old text and leaves the field. A dialog around it stays open.'],
    ['Leaving the field', 'Saves, like Enter.'],
  ],
  pillars: [
    'Type: no size of its own. The same input is shown while reading and while writing, so there is nothing to line up.',
    'Space: the plate reaches 6 px to the sides and 3 px up and down, outside of the text column.',
    'State: no plate at rest, the hover step under the pointer, the rest step of a field while writing.',
    'Focus: the thin line of a field, without its glow, because text stands close around it.',
    'Motion: the plate fades out after the pointer. The width follows the text in one frame.',
  ],
}

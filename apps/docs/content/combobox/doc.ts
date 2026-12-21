import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'combobox',
  title: 'Combobox',
  group: 'Inputs',
  summary: 'One choice from a long list that you narrow by typing. The best match is always under the pill, so Enter takes it.',
  use: ['Ten options or more: languages, fonts, countries.', 'People know the name of what they want.'],
  avoid: ['A short list. Use Select.', 'Any text is allowed, not only an option of the list. Use Input.'],
  variants: [
    {
      id: 'A',
      demo: 'Chevron',
      title: 'Chevron at the end',
      good: ['Says at once that there is a list to look through.', 'Looks like Select, so a form reads as one set.'],
      bad: ['Does not say that typing works.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Lens',
      title: 'Magnifier at the start',
      good: ['Invites typing, which is the fastest way through a long list.'],
      bad: ['Looks like a search box, so the list comes as a surprise.', 'The icon takes room from the name.'],
    },
    {
      id: 'C',
      demo: 'Dot',
      title: 'Dot instead of a check',
      good: ['Says that only one option can be chosen, as in a radio group.'],
      bad: ['Smaller than a check, so it is slower to find in a long list.'],
    },
  ],
  examples: [
    { demo: 'Rows', title: 'Rows with an icon and a value', text: 'A function draws each option. Typing still searches the label.' },
    { demo: 'Labelled', title: 'With a label', text: 'The label of the Field names the input, so it needs no aria-label.' },
    { demo: 'Controlled', title: 'Controlled', text: 'The page holds the value. Clearing the field gives null.' },
  ],
  parts: [
    {
      name: 'Combobox',
      text: 'Holds the options, the value and the state of the list.',
      props: [
        { name: 'options', type: '{ value: string, label: string }[]', required: true, text: 'What can be chosen. The label is searched and shown in the field.' },
        { name: 'value, defaultValue', type: 'string | null', default: 'null', text: 'Controlled or starting value.' },
        { name: 'onValueChange', type: '(value: string | null) => void', text: 'The new value, or null when the field is cleared.' },
        { name: 'filter', type: '(option, query: string) => boolean', text: 'Replaces the search in the label.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'The field and the list together.' },
        { name: 'open, onOpenChange', type: 'boolean, (open: boolean) => void', text: 'Controls the list from the page.' },
        { name: 'name, required', type: 'string, boolean', text: 'For a sent form.' },
        { name: 'disabled, readOnly', type: 'boolean', default: 'false', text: 'Dims the field, or only keeps the value from changing.' },
      ],
    },
    {
      name: 'ComboboxInput',
      text: 'The field. Takes the props of an input.',
      props: [
        { name: 'placeholder', type: 'string', text: 'Text before anything is chosen.' },
        { name: 'clearLabel', type: 'string', text: 'Adds a cross that clears the value, and names it for a screen reader.' },
        { name: 'start', type: 'ReactNode', text: 'An icon before the text.' },
        { name: 'chevron', type: 'boolean', default: 'true', text: 'The chevron that opens and closes the list.' },
        { name: 'aria-label', type: 'string', text: 'Name for a screen reader. Not needed next to a FieldLabel.' },
      ],
    },
    {
      name: 'ComboboxContent',
      text: 'The list. At least as wide as the field and never taller than the window.',
      props: [
        { name: 'empty', type: 'ReactNode', required: true, text: 'What stands in the list when nothing matches.' },
        { name: 'children', type: '(option) => ReactNode', text: 'Draws one option. Without it a row shows the label.' },
        { name: 'mark', type: "'check' | 'dot'", default: "'check'", text: 'The sign of the chosen option.' },
      ],
    },
    {
      name: 'ComboboxItem',
      text: 'One option, for a list that draws its own rows.',
      props: [
        { name: 'value', type: 'string', required: true, text: 'The value of the option.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'The text of the row.' },
        { name: 'icon', type: 'ReactNode', text: 'Stands before the text.' },
        { name: 'trail', type: 'ReactNode', text: 'Quiet text at the end of the row.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the option. It cannot be chosen.' },
      ],
    },
  ],
  keys: [
    ['Letters', 'Open the list and leave only the options that contain them.'],
    ['Arrow down, Arrow up', 'Open the list, then move the pill by one option.'],
    ['Enter', 'Chooses the option under the pill.'],
    ['Escape', 'Closes the list and brings back the chosen text.'],
    ['Delete the whole text', 'Clears the value.'],
    ['Tab', 'Closes the list, brings back the chosen text and moves on.'],
  ],
  pillars: [
    'Size: the field has the height of Input, a row has the height of the field.',
    'Shape: the rows are concentric with the list at every corner setting.',
    'Sliding: the pill of Select. It follows the keys, the pointer and the search.',
    'Motion: the list opens in one frame, the chevron turns and the check draws itself.',
  ],
}

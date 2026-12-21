import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'checkbox',
  title: 'Checkbox',
  group: 'Inputs',
  summary: 'A box that is on, off or in between. The check is drawn in one stroke, as with a pen.',
  use: ['Any number of answers out of a list, also none.', 'A consent that takes effect when a form is sent.'],
  avoid: ['A setting that works at once. Use Switch.', 'Exactly one answer. Use Radio or Toggle group.'],
  variants: [
    {
      id: 'A',
      demo: 'After',
      title: 'Name after the box',
      good: ['The boxes stand in one column, so a glance shows what is on.', 'Box and name are close, so nobody mixes up the rows.'],
      bad: ['The names start further from the edge than other text of the card.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Before',
      title: 'Box at the end of the row',
      good: ['The names start at the edge, like all other text of a card.'],
      bad: ['The wider the row, the harder it is to see which box belongs to which name.'],
    },
    {
      id: 'C',
      demo: 'Parent',
      title: 'With a parent box',
      good: ['One click for the whole list.', 'The dash says that only some of them are on.'],
      bad: ['For two or three boxes it is one more thing to read.'],
    },
  ],
  examples: [
    { demo: 'Controlled', title: 'Controlled', text: 'The page holds the list of chosen files and counts them on the button.' },
    { demo: 'Consent', title: 'Required in a form', text: 'Send the form with an empty box to see the error.' },
    { demo: 'States', title: 'States', text: 'Mixed is as strong as on, because something is chosen. A box that must be on gets a red border.' },
    { demo: 'Sizes', title: 'Sizes', text: 'The box is as big as the icon of a button of the same size: 10, 12, 14, 16 and 18 px.' },
  ],
  parts: [
    {
      name: 'Checkbox',
      text: 'The box with its name. A click on the name works too.',
      props: [
        { name: 'children', type: 'ReactNode', text: 'The name after the box. Without it, aria-label is required.' },
        { name: 'checked, defaultChecked', type: 'boolean', default: 'false', text: 'Controlled or starting state.' },
        { name: 'onCheckedChange', type: '(checked: boolean) => void', text: 'The new state.' },
        { name: 'indeterminate', type: 'boolean', default: 'false', text: 'Shows a dash: some of the things under it are on.' },
        { name: 'value', type: 'string', text: 'Name of the box inside a CheckboxGroup.' },
        { name: 'parent', type: 'boolean', default: 'false', text: 'Turns the whole CheckboxGroup on and off.' },
        { name: 'required', type: 'boolean', default: 'false', text: 'The form cannot be sent while the box is off.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'The box and the text of its name.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the box with its name and takes it out of the tab order.' },
      ],
    },
    {
      name: 'CheckboxGroup',
      text: 'Several boxes with one list of chosen values.',
      props: [
        { name: 'aria-label', type: 'string', text: 'Name of the group for a screen reader.' },
        { name: 'value, defaultValue', type: 'string[]', text: 'Controlled or starting list of chosen values.' },
        { name: 'onValueChange', type: '(value: string[]) => void', text: 'The new list.' },
        { name: 'allValues', type: 'string[]', text: 'All values that the parent box turns on. Needed only with a parent.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Size of every box in the group.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Turns off every box in the group.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Moves to the next box.'],
    ['Space', 'Turns the box on or off. A parent goes through all, none and the choice from before.'],
  ],
  pillars: [
    'Size: the box is the icon of a button of the same size.',
    'Shape: the corner follows the corner setting up to about a third of the box, so it never looks like a radio.',
    'Motion: the check draws itself in 350 ms and is wiped off in 150 ms.',
    'Color: a chosen box takes the accent of the theme, black or white when there is none.',
  ],
}

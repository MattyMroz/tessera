import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'select',
  title: 'Select',
  group: 'Inputs',
  summary: 'One choice from a list that opens on demand. The chosen option lands exactly on the text of the button.',
  use: ['More than five options, or names too long for one row.', 'The current value matters more than the other options.'],
  avoid: ['A few short options. Use Toggle group, so all of them are visible.', 'A list so long that people have to search it. Use Combobox.', 'Actions instead of values. Use Menu.'],
  variants: [
    {
      id: 'A',
      demo: 'OverTrigger',
      title: 'List over the button',
      good: ['The eye stays on the value: its text does not move when the list opens.', 'The options next to the current one are the closest to the pointer.'],
      bad: ['The list covers what stands around the button.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Below',
      title: 'List under the button',
      good: ['The button stays visible, together with everything above it.'],
      bad: ['A choice at the end of the list is far from the pointer every time.'],
    },
    {
      id: 'C',
      demo: 'Above',
      title: 'List above the button',
      good: ['Leaves room below, good for a bar at the bottom of the window.'],
      bad: ['The first option is the farthest one from the pointer.'],
    },
    {
      id: 'D',
      demo: 'Dot',
      title: 'Dot instead of a check',
      good: ['Says that only one option can be chosen, as in a radio group.'],
      bad: ['Smaller than a check, so it is slower to find in a long list.'],
    },
  ],
  examples: [
    { demo: 'Groups', title: 'Groups with a value at the end', text: 'A heading names a part of the list. trail holds a price, a size or a shortcut.' },
    { demo: 'Controlled', title: 'Controlled', text: 'The page holds the value. The new one slides into the button from below.' },
    { demo: 'InField', title: 'In a field', text: 'The label of the Field names the button, so it needs no aria-label.' },
  ],
  parts: [
    {
      name: 'Select',
      text: 'Holds the value and the state of the list.',
      props: [
        { name: 'value, defaultValue', type: 'string | null', default: 'null', text: 'Controlled or starting value. null shows the placeholder.' },
        { name: 'onValueChange', type: '(value: string | null) => void', text: 'The new value.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'The button and the list together.' },
        { name: 'open, onOpenChange', type: 'boolean, (open: boolean) => void', text: 'Controls the list from the page.' },
        { name: 'name', type: 'string', text: 'Name of the value in a sent form.' },
        { name: 'required', type: 'boolean', default: 'false', text: 'The form cannot be sent without a value.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the button. The list does not open.' },
        { name: 'modal', type: 'boolean', default: 'false', text: 'Blocks the rest of the page while the list is open.' },
      ],
    },
    {
      name: 'SelectTrigger',
      text: 'A Button with a chevron. Takes the props of Button apart from children.',
      props: [
        { name: 'placeholder', type: 'string', required: true, text: 'Text before anything is chosen.' },
        { name: 'labels', type: 'Record<string, ReactNode>', required: true, text: 'The text of each value.' },
        { name: 'variant', type: "'soft' | 'outline' | 'raised' | 'ghost' | 'solid'", default: "'ghost'", text: 'The look of the button.' },
        { name: 'aria-label', type: 'string', text: 'Name for a screen reader. Not needed next to a FieldLabel.' },
      ],
    },
    {
      name: 'SelectContent',
      text: 'The list. At least as wide as the button and never taller than the window.',
      props: [
        { name: 'align', type: "'trigger' | 'bottom' | 'top'", default: "'trigger'", text: 'Over the button, under it or above it.' },
        { name: 'mark', type: "'check' | 'dot'", default: "'check'", text: 'The sign of the chosen option.' },
      ],
    },
    {
      name: 'SelectItem',
      text: 'One option.',
      props: [
        { name: 'value', type: 'string', required: true, text: 'What the Select reports for this option.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'The text of the option.' },
        { name: 'icon', type: 'ReactNode', text: 'Stands before the text.' },
        { name: 'trail', type: 'ReactNode', text: 'Quiet text at the end of the row.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the option. It cannot be chosen.' },
      ],
    },
    {
      name: 'SelectGroup, SelectGroupLabel, SelectSeparator',
      text: 'A part of the list, its heading and a line between two parts.',
      props: [{ name: 'children', type: 'ReactNode', text: 'The options of the group, or the text of the heading.' }],
    },
  ],
  keys: [
    ['Enter, Space', 'Opens the list. In the list, chooses the option under the pill.'],
    ['Arrow down, Arrow up', 'Opens the list, then moves the pill by one option.'],
    ['Home, End', 'Moves the pill to the first or the last option.'],
    ['Letters', 'Move the pill to the option that starts with them. On a closed list they choose it at once.'],
    ['Escape, Tab', 'Closes the list and keeps the old value.'],
  ],
  pillars: [
    'Size: a row has the height of the button.',
    'Shape: the rows are concentric with the list at every corner setting.',
    'Sliding: one pill follows the pointer and the keys; its front edge leaves first.',
    'Motion: the list opens and closes in one frame. Only the chevron turns and the value in the button changes places.',
    'Depth: the list is an overlay, one level above a raised card.',
  ],
}

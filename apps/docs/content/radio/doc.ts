import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'radio',
  title: 'Radio',
  group: 'Inputs',
  summary: 'One answer out of a few, all of them visible. The dot springs out of the middle of the chosen circle.',
  use: ['Two to six answers that people compare before they choose.', 'Names too long for a Toggle group, or names that need a hint.'],
  avoid: ['More answers than that. Use Select.', 'Several answers at once. Use Checkbox.', 'A plain on or off. Use Switch.'],
  variants: [
    {
      id: 'A',
      demo: 'Column',
      title: 'One under another',
      good: ['Room for names of any length.', 'The dot is easy to find: all circles stand in one column.'],
      bad: ['Takes a row for every answer.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Row',
      title: 'In one row',
      good: ['Saves height for two or three short answers.'],
      bad: ['It takes a moment to see which circle belongs to which name.', 'Long names do not fit.'],
    },
    {
      id: 'C',
      demo: 'Hint',
      title: 'With a hint under the name',
      good: ['Shows the price of each answer before the choice.'],
      bad: ['Twice as tall.', 'A screen reader reads the hint as a part of the name.'],
    },
  ],
  examples: [
    { demo: 'Controlled', title: 'Controlled', text: 'The page holds the answer and shows what it costs.' },
    { demo: 'InField', title: 'In a field', text: 'The label of the Field names the group. The keys skip a disabled answer.' },
    { demo: 'Sizes', title: 'Sizes', text: 'The circle is as big as the icon of a button of the same size: 10, 12, 14, 16 and 18 px.' },
  ],
  parts: [
    {
      name: 'RadioGroup',
      text: 'Holds the answers and the choice.',
      props: [
        { name: 'aria-label', type: 'string', text: 'Name of the group for a screen reader. Not needed next to a FieldLabel.' },
        { name: 'value, defaultValue', type: 'string', text: 'Controlled or starting answer. Without both, nothing is chosen.' },
        { name: 'onValueChange', type: '(value: string) => void', text: 'The new answer.' },
        { name: 'name', type: 'string', text: 'Name of the answer in a sent form.' },
        { name: 'required', type: 'boolean', default: 'false', text: 'The form cannot be sent without an answer.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'The circles and the text of the names.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Turns off every answer.' },
      ],
    },
    {
      name: 'Radio',
      text: 'One answer. A click on its name works too.',
      props: [
        { name: 'value', type: 'string', required: true, text: 'What the group reports for this answer.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'The name after the circle.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the answer; clicks and keys skip it.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Enters the group at the chosen answer, the next Tab leaves it.'],
    ['Arrow down, Arrow right', 'Chooses the next answer, after the last one the first.'],
    ['Arrow up, Arrow left', 'Chooses the previous answer, before the first one the last.'],
    ['Space', 'Chooses the focused answer when nothing is chosen yet.'],
  ],
  pillars: [
    'Size: the circle is the icon of a button of the same size.',
    'Shape: always a circle, at every corner setting, so it never looks like a checkbox.',
    'Motion: the dot springs out in 220 ms. The old one is gone in one frame, so only one is ever visible.',
    'Color: the fill of a chosen checkbox.',
  ],
}

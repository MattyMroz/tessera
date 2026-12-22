import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'chip-group',
  title: 'Chip group',
  group: 'Inputs',
  summary: 'Filters that go on and off on their own. A chip never changes its width, and one that is on is never hidden.',
  use: ['Filters above a list: genres, states, tags.', 'Up to about twenty short names, any number of them on at once.'],
  avoid: [
    'One choice out of a few. Use Toggle group.',
    'One option alone. Use Toggle.',
    'Options with an explanation. Use Choice card.',
    'More names than fit in three lines, or names people type. Use Tag field.',
  ],
  variants: [
    {
      id: 'A',
      demo: 'Filled',
      title: 'Filled',
      good: ['Full contrast: what is on is seen at once, also from far away.', 'Nothing but the name, so the most chips fit in a line.'],
      bad: ['Ten filled chips weigh more than the list under them.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Checks',
      title: 'Plus and check',
      good: ['The plus says before the first click that a chip can be added.', 'Quiet, also when most of them are on.'],
      bad: ['The outlines add up when there are many.', 'Every chip is wider by a sign.'],
    },
    {
      id: 'C',
      demo: 'OneLine',
      title: 'One line',
      good: ['Always one row high, so the list under it does not move.', 'Fits a phone and a toolbar.'],
      bad: ['A part of the filters is out of sight, also one that is on.', 'Without a wheel or a finger it takes the keys to reach the end.'],
    },
  ],
  examples: [
    { demo: 'Counts', title: 'Icons and counts', text: 'trail holds the number of results. A filter that would find nothing is disabled. With checks the icon gives its place to the check.' },
    { demo: 'Clear', title: 'With a clear button', text: 'The page holds the choice, so a button beside the chips can empty it. Here one size smaller.' },
  ],
  parts: [
    {
      name: 'ChipGroup',
      text: 'Draws the chips from data.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Name of the group for a screen reader.' },
        { name: 'options', type: 'ChipOption[]', required: true, text: 'The chips.' },
        { name: 'value, defaultValue', type: 'string[]', default: '[]', text: 'The chips that are on, controlled or at the start.' },
        { name: 'onValueChange', type: '(value: string[]) => void', text: 'The whole new choice.' },
        { name: 'variant', type: "'solid' | 'check'", default: "'solid'", text: 'A fill that turns solid, or a plus that turns into a check.' },
        { name: 'layout', type: "'wrap' | 'line'", default: "'wrap'", text: 'As many lines as needed, or one line that scrolls.' },
        { name: 'max', type: 'number', text: 'How many chips stay in sight before the rest hides behind a button. Chips that are on stay as well.' },
        { name: 'moreLabel', type: '(hidden: number) => string', text: 'Text of that button. Required with max.' },
        { name: 'lessLabel', type: 'string', text: 'Its text while everything is shown. Required with max.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height, text and icon together.' },
      ],
    },
    {
      name: 'ChipOption',
      text: 'One chip of the data.',
      props: [
        { name: 'value', type: 'string', required: true, text: 'Unique in the group.' },
        { name: 'label', type: 'ReactNode', required: true, text: 'The name.' },
        { name: 'icon', type: 'ReactNode', text: 'Stands before the name.' },
        { name: 'trail', type: 'ReactNode', text: 'A count after the name.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the chip; clicks and keys skip it.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Goes to the chip used last. The next Tab leaves the group.'],
    ['Arrow right, Arrow down', 'The next chip, after the last one the first.'],
    ['Arrow left, Arrow up', 'The previous chip, before the first one the last.'],
    ['Home, End', 'The first or the last chip.'],
    ['Letters', 'The next chip that starts with them.'],
    ['Enter, Space', 'Turns the chip on or off, or shows the hidden ones.'],
  ],
  pillars: [
    'Size: a chip has the height of a button of the same size.',
    'State: the looks are those of a soft, a solid and an outlined button. A chip that is on reacts to the pointer as well.',
    'Motion: the whole chip gives way by three percent under the finger. The check grows in the place of the plus, nothing else moves.',
    'Space: the same gap to the side and down, and it grows with the density of the theme.',
  ],
}

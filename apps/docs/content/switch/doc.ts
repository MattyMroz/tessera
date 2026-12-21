import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'switch',
  title: 'Switch',
  group: 'Inputs',
  summary: 'A setting that is on or off and works at once. The thumb stretches under the finger, then slides to the other side.',
  use: ['A setting that takes effect right away: sounds, dark mode, sync.', 'Exactly two states, on and off.'],
  avoid: ['A choice that waits for a Save or Send button. Use Checkbox.', 'Two equal options, such as left and right. Use Toggle group.'],
  variants: [
    {
      id: 'A',
      demo: 'End',
      title: 'At the end of the row',
      good: ['Names on the left and switches on the right, so a long list is easy to read.', 'The whole row is one big target.'],
      bad: ['In a wide row the eye has to travel from the name to the switch.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Start',
      title: 'Before its name',
      good: ['Name and switch stand together at any width.'],
      bad: ['The names start further from the edge than other text of the card.'],
    },
    {
      id: 'C',
      demo: 'Alone',
      title: 'Without a name',
      good: ['The smallest one, for a table with a heading over the column.'],
      bad: ['Nothing on the screen says what it does, so it needs aria-label.'],
    },
  ],
  examples: [
    { demo: 'Controlled', title: 'Controlled', text: 'The page holds the state and says what it means.' },
    { demo: 'States', title: 'States', text: 'Off is a plain gray, on takes the color of a chosen checkbox. A disabled switch keeps its side.' },
    { demo: 'Sizes', title: 'Sizes', text: 'The track is 14, 17, 21, 24 and 31 px high and the thumb always fills three quarters of it.' },
  ],
  parts: [
    {
      name: 'Switch',
      text: 'The switch with its name. A click on the name works too.',
      props: [
        { name: 'children', type: 'ReactNode', text: 'The name after the switch. Without it, aria-label or a label around it is required.' },
        { name: 'checked, defaultChecked', type: 'boolean', default: 'false', text: 'Controlled or starting state.' },
        { name: 'onCheckedChange', type: '(checked: boolean) => void', text: 'The new state.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'The track, the thumb and the text of the name.' },
        { name: 'name', type: 'string', text: 'Name of the state in a sent form.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the switch with its name and takes it out of the tab order.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Moves to the next switch.'],
    ['Space, Enter', 'Turns the switch on or off.'],
  ],
  pillars: [
    'Size: the track is a little lower than a button of the same size, the thumb is three quarters of the track.',
    'Shape: a capsule at every corner setting.',
    'Sliding: the thumb is the pill of a toggle group, so it travels the same way, front edge first.',
    'Motion: a press stretches the thumb by a quarter toward the other side.',
    'Color: on takes the accent of the theme, black or white when there is none.',
  ],
}

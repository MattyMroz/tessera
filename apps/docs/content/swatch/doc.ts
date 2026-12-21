import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'swatch',
  title: 'Swatch',
  group: 'Inputs',
  summary: 'One color out of a short set. The pill behind the color slides to the one you choose.',
  use: ['An accent for an app, a label, a calendar.', 'Two to about twenty colors that somebody picked with care.'],
  avoid: ['Any color at all. That needs a color picker.', 'Colors that differ only a little: people cannot tell them apart.', 'A choice that is not a color. Use Toggle group.'],
  variants: [
    {
      id: 'A',
      demo: 'Round',
      title: 'Dots',
      good: ['Reads as paint, not as a button.', 'Air between the colors, so they do not change each other.'],
      bad: ['A small area of color: pale ones are hard to judge.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Square',
      title: 'Tiles',
      good: ['A fifth more color in the same place.', 'Fits next to checkboxes and square icons.'],
      bad: ['Next to checkboxes a tile looks like one more checkbox.'],
    },
    {
      id: 'C',
      demo: 'Named',
      title: 'With the name of the color',
      good: ['Works for people who do not see the difference between green and red.', 'The name stays in one place, so nothing jumps.'],
      bad: ['Takes one more line.'],
    },
  ],
  examples: [
    { demo: 'Labels', title: 'The color of a label', text: 'Six colors with a meaning, next to the name they color.' },
    { demo: 'Accents', title: 'Every accent of Tessera', text: 'The set wraps to the width it gets and the pill slides between the rows.' },
    { demo: 'Sizes', title: 'Sizes', text: 'The cell is as tall as a button of the same size, the color as big as its icon.' },
  ],
  parts: [
    {
      name: 'SwatchGroup',
      text: 'Holds the colors and the choice.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Name of the group for a screen reader.' },
        { name: 'value, defaultValue', type: 'string', text: 'Controlled or starting choice. Without both, nothing is chosen.' },
        { name: 'onValueChange', type: '(value: string) => void', text: 'The new choice.' },
        { name: 'shape', type: "'round' | 'square'", default: "'round'", text: 'Dots or tiles. A tile takes the corner of a checkbox.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'The cell and the color in it.' },
        { name: 'sliding', type: "'stretch' | 'glide' | 'bounce' | 'off'", default: 'inherited', text: 'How the pill goes to the new color.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'The Swatch parts.' },
      ],
    },
    {
      name: 'Swatch',
      text: 'One color.',
      props: [
        { name: 'value', type: 'string', required: true, text: 'What the group reports for this color.' },
        { name: 'color', type: 'string', required: true, text: 'Any CSS color. It is painted as given, in both modes.' },
        { name: 'aria-label', type: 'string', required: true, text: 'The name of the color.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the color; clicks and keys skip it.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Enters the group at the chosen color, the next Tab leaves it.'],
    ['Arrow right, Arrow down', 'Chooses the next color, after the last one the first.'],
    ['Arrow left, Arrow up', 'Chooses the previous color, before the first one the last.'],
    ['Space', 'Chooses the focused color when nothing is chosen yet.'],
  ],
  pillars: [
    'Sliding: the pill of a toggle group, the front edge first.',
    'Size: the cell of a button with only an icon.',
    'Shape: a tile has the corner of a checkbox, a dot is always a circle.',
    'Color: the only element that takes a color from outside.',
  ],
}

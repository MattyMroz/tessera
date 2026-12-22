import { length } from '../value-samples'
import type { ValueTableProps } from '../value-table'
import { DENSITY_TITLES } from './densities'

export const SPACE_VALUES: Omit<ValueTableProps, 'pillar'> = {
  at: { axis: 'density', label: 'Density of the values below', titles: DENSITY_TITLES },
  groups: [
    {
      title: 'Between things',
      values: {
        '--ts-space-segment': { draw: length, text: 'The seam between neighbours that touch. The same in every density.', used: 'button-group' },
        '--ts-space-inset': { draw: length, text: 'Inside a pair: a title and its text, a label and its field.', used: 'field' },
        '--ts-space-group': { draw: length, text: 'Between things of one kind, and the air in a small popover.', used: 'popover' },
        '--ts-space-indent': { draw: length, text: 'One level deeper in a tree.', used: 'tree' },
      },
    },
    {
      title: 'Around things',
      values: {
        '--ts-space-card-small': { draw: length, text: 'Between the parts of a card, and the air in a small card.', used: 'card' },
        '--ts-space-card': { draw: length, text: 'The air in a card, and the gap between cards.', used: 'card' },
        '--ts-space-dialog': { draw: length, text: 'The air in a window, where there is one thing to decide.', used: 'dialog' },
      },
    },
  ],
}

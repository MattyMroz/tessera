import { color, length, offset } from '../value-samples'
import type { ValueTableProps } from '../value-table'

export const FOCUS_VALUES: Omit<ValueTableProps, 'pillar'> = {
  groups: [
    {
      title: 'The ring',
      values: {
        '--ts-focus-color': { draw: color, text: 'Ink that lets the page through a little, or the accent when there is one.', used: 'button' },
        '--ts-focus-width': { draw: length, text: 'How thick the ring is.', used: 'button' },
        '--ts-focus-offset': { draw: length, text: 'The gap between the control and the ring.', used: 'button' },
        '--ts-focus-offset-inset': { draw: offset, text: 'The same, but inside, where neighbours touch.', used: 'toggle-group' },
      },
    },
    {
      title: 'In a field',
      values: {
        '--ts-focus-field-color': { draw: color, text: 'The thin line on the edge of the field.', used: 'input' },
        '--ts-focus-halo': { draw: length, text: 'How wide the soft halo is.', used: 'input' },
        '--ts-focus-halo-color': { draw: color, text: 'The color of the halo.', used: 'input' },
      },
    },
  ],
}

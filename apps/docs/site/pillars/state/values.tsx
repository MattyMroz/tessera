import { color, cursor, opacity } from '../value-samples'
import type { ValueTableProps } from '../value-table'

export const STATE_VALUES: Omit<ValueTableProps, 'pillar'> = {
  groups: [
    {
      title: 'The ladder',
      values: {
        '--ts-state-ink': { draw: color, text: 'What is laid over a surface: black in light, white in dark.', used: 'button' },
        '--ts-state-rest': { draw: opacity, text: 'The share of ink at rest, in a soft button and a field.', used: 'button' },
        '--ts-state-hover': { draw: opacity, text: 'The share of ink under the pointer.', used: 'button' },
        '--ts-state-press': { draw: opacity, text: 'The share of ink while you hold it down.', used: 'button' },
      },
    },
    {
      title: 'In a list',
      values: {
        '--ts-state-indicator': { draw: opacity, text: 'The pill under the pointer in a menu.', used: 'menu' },
        '--ts-state-indicator-track': { draw: opacity, text: 'The same in a track, where the chosen one stands beside it.', used: 'toggle-group' },
        '--ts-state-indicator-beside': { draw: opacity, text: 'The same beside a chosen row, so the chosen one stays stronger.', used: 'nav' },
        '--ts-state-selected-fill': { draw: opacity, text: 'How much color a chosen row gets.', used: 'nav' },
        '--ts-state-selected-fill-color': { draw: color, text: 'That color: the ink, or the accent when there is one.', used: 'nav' },
        '--ts-state-selected-pill': { draw: color, text: 'The chosen pill in a track.', used: 'toggle-group' },
      },
    },
    {
      title: 'In color',
      values: {
        '--ts-state-tint-rest': { draw: opacity, text: 'A soft button in a color, at rest.', used: 'button' },
        '--ts-state-tint-hover': { draw: opacity, text: 'The same under the pointer. Color needs a wider step than ink.', used: 'button' },
        '--ts-state-tint-press': { draw: opacity, text: 'The same while you hold it down.', used: 'button' },
        '--ts-state-tint-border': { draw: opacity, text: 'The edge of a button in a color.', used: 'button' },
        '--ts-state-invalid-color': { draw: color, text: 'The edge and the message of a field with a mistake.', used: 'field' },
      },
    },
    {
      title: 'Off and pointer',
      values: {
        '--ts-state-disabled': { draw: opacity, text: 'How much is left of a control that is off.', used: 'button' },
        '--ts-state-cursor': { draw: cursor, text: 'The pointer over a control. An arrow in an app, a hand on a website.', used: 'button' },
      },
    },
  ],
}

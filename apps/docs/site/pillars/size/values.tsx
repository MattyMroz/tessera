import { capLength, length, letters, offset, stroke } from '../value-samples'
import type { ValueTableProps } from '../value-table'
import { SIZE_TITLES } from './sizes'

const text = letters('fontSize', 'font-size')
const leading = letters('lineHeight', 'line-height')

export const SIZE_VALUES: Omit<ValueTableProps, 'pillar'> = {
  at: { axis: 'size', label: 'Size of the values below', titles: SIZE_TITLES },
  groups: [
    {
      title: 'A control',
      values: {
        '--ts-size-height': { draw: length, text: 'The height of everything you can click. On a touch screen never below 24 px.', used: 'button' },
        '--ts-size-step': { draw: length, text: 'The same step without the rule for touch, for things you only read.', used: 'badge' },
        '--ts-size-half': { draw: length, text: 'Half of the step.', used: 'button' },
        '--ts-size-text': { draw: text, text: 'The text that belongs to this height.', used: 'button' },
        '--ts-size-leading': { draw: leading, text: 'The line of that text.', used: 'button' },
        '--ts-size-icon': { draw: length, text: 'The icon that belongs to this text.', used: 'button' },
        '--ts-size-icon-stroke': { draw: stroke, text: 'The line of the icon. A small icon gets a thicker one, so it does not fade.', used: 'button' },
        '--ts-size-gap': { draw: length, text: 'Between the icon and the text: a quarter of the height, less 2.', used: 'button' },
        '--ts-size-label-min': { draw: length, text: 'A button with a word is at least two and a half times as wide as it is tall.', used: 'button' },
      },
    },
    {
      title: 'Around and inside',
      values: {
        '--ts-size-wrap': { draw: length, text: 'The gap between a track or a menu and what lies in it: an eighth of the height.', used: 'toggle-group' },
        '--ts-size-cap-pad': { draw: capLength, text: 'What is cut above the capitals and under the line, so the letters stand in the middle.', used: 'button' },
        '--ts-size-cap-inset': { draw: capLength, text: 'From the edge to the capitals in a text of many lines.', used: 'tooltip' },
        '--ts-size-icon-cap-pad': { draw: capLength, text: 'How far an icon reaches over the capitals beside it.', used: 'link' },
        '--ts-size-inline': { draw: length, text: 'The height of a control that stands in a line of text.', used: 'kbd' },
        '--ts-size-inline-bleed': { draw: offset, text: 'How far it may reach out of the line, so the line does not move.', used: 'kbd' },
      },
    },
    {
      title: 'Boxes and switches',
      values: {
        '--ts-size-box': { draw: length, text: 'A checkbox and a radio, as big as the icon. On a touch screen never below 24 px.', used: 'checkbox' },
        '--ts-size-mark-stroke': { draw: stroke, text: 'The line of the check. It is thicker than an icon, because it stands on a fill.', used: 'checkbox' },
        '--ts-size-label-gap': { draw: length, text: 'From the box to its text: half of the box.', used: 'checkbox' },
        '--ts-size-track-block': { draw: length, text: 'The height of a switch: six sevenths of the control beside it.', used: 'switch' },
        '--ts-size-track-inline': { draw: length, text: 'The width of a switch: its height and one more thumb.', used: 'switch' },
        '--ts-size-thumb': { draw: length, text: 'The thumb of a switch.', used: 'switch' },
        '--ts-size-thumb-inset': { draw: length, text: 'From the thumb to the edge.', used: 'switch' },
        '--ts-size-thumb-stretch': { draw: length, text: 'How much the thumb stretches under a finger.', used: 'switch' },
      },
    },
    {
      title: 'Bars',
      values: {
        '--ts-size-rail': { draw: length, text: 'A thin bar: progress, a scrollbar.', used: 'progress' },
        '--ts-size-grip': { draw: length, text: 'The little line you hold.', used: 'slider' },
      },
    },
    {
      title: 'Arrow',
      values: {
        '--ts-size-arrow': { draw: length, text: 'The side of the square that makes the arrow of a tooltip.', used: 'tooltip' },
        '--ts-size-arrow-shift': { draw: offset, text: 'How far the arrow is pushed out of the plate.', used: 'tooltip' },
        '--ts-size-arrow-reach': { draw: length, text: 'How far its tip reaches.', used: 'tooltip' },
      },
    },
  ],
}

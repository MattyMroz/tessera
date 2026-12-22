import type { ValueTableProps } from '../value-table'
import { corner, curve, image, inside, joint, length, mask, turn } from '../value-samples'

const CARD = { 'data-surface': '', 'data-inset': 'card' } as const
const CUT = { 'data-cut': 'start' } as const

export const SHAPE_VALUES: Omit<ValueTableProps, 'pillar'> = {
  at: { axis: 'corners', label: 'Corners of the values below', titles: { none: 'Square', sm: 'Small', md: 'Medium', lg: 'Large', full: 'Round' } },
  groups: [
    {
      title: 'Controls',
      values: {
        '--ts-shape-control': { draw: corner, text: 'The own corner of a control: a share of its height, a half when the corners are round.', used: 'button' },
        '--ts-shape-control-radius': { draw: corner, text: 'The corner a control really gets where it stands. In a tight surface it follows the surface.', used: 'input' },
        '--ts-shape-control-side': { draw: length, text: 'From the edge to the text. A rounder end needs more room.', used: 'button' },
        '--ts-shape-control-side-icon': { draw: length, text: 'From the edge to an icon, which has air of its own.', used: 'button' },
        '--ts-shape-box': { draw: corner, text: 'The corner of a small box.', used: 'checkbox' },
        '--ts-shape-mark-inset': { draw: length, text: 'From the box to the check inside.', used: 'checkbox' },
        '--ts-shape-track': { draw: corner, text: 'The end of the track of a switch, always a half circle.', used: 'switch' },
        '--ts-shape-thumb': { draw: corner, text: 'The thumb of a switch, always a circle.', used: 'switch' },
        '--ts-shape-grip-inset': { draw: length, text: 'From the end of the fill to its grip, so the grip never stands in the curve.', used: 'slider' },
      },
    },
    {
      title: 'Surfaces',
      values: {
        '--ts-shape-surface': { draw: inside(CARD, corner), text: 'The corner of a surface. Read here in a card.', used: 'card' },
        '--ts-shape-inset': { draw: inside(CARD, length), text: 'The distance from the edge to the content: the gap, the line and a quarter of the corner.', used: 'card' },
        '--ts-shape-inner': { draw: inside(CARD, corner), text: 'The corner that shares its centre with the surface: the outer corner minus the distance.', used: 'card' },
        '--ts-shape-concentric': { draw: inside(CARD, corner), text: 'The corner of a control that stands right in the corner of a window.', used: 'dialog' },
        '--ts-shape-stroke': { draw: length, text: 'Every line. Thicker when the system asks for more contrast.', used: 'separator' },
      },
    },
    {
      title: 'Curves',
      values: {
        '--ts-shape-corner': { draw: curve, text: 'The curve of a surface.', used: 'card' },
        '--ts-shape-control-corner': { draw: curve, text: 'The curve of a control. A half circle stays a circle.', used: 'button' },
        '--ts-shape-round-corner': { draw: curve, text: 'A curve that is a circle in every theme.', used: 'avatar' },
      },
    },
    {
      title: 'Joining',
      values: {
        '--ts-shape-joint': { draw: corner, text: 'The small corner where two neighbours meet.', used: 'button-group' },
        '--ts-shape-joint-ease': { draw: length, text: 'What the side of a joined control gives back, because its end is less round.', used: 'button-group' },
        '--ts-shape-free-start-start': { draw: joint('borderTopLeftRadius'), text: 'One when the top left corner is free, zero when it meets a neighbour.', used: 'button-group' },
        '--ts-shape-free-start-end': { draw: joint('borderTopRightRadius'), text: 'The same for the top right corner.', used: 'button-group' },
        '--ts-shape-free-end-start': { draw: joint('borderBottomLeftRadius'), text: 'The same for the bottom left corner.', used: 'button-group' },
        '--ts-shape-free-end-end': { draw: joint('borderBottomRightRadius'), text: 'The same for the bottom right corner.', used: 'button-group' },
      },
    },
    {
      title: 'Folder tab',
      values: {
        '--ts-shape-folder': { draw: corner, text: 'One corner for the top of the tab, its feet and the sheet.', used: 'tabs' },
        '--ts-shape-folder-inner': { draw: corner, text: 'The hover plate inside a tab: the same corner minus the gap.', used: 'tabs' },
        '--ts-shape-foot': { draw: length, text: 'The width of a foot. It covers the side line of the tab.', used: 'tabs' },
        '--ts-shape-foot-start': { draw: image, text: 'The left foot: a circle taken out of a square, with its line.', used: 'tabs' },
        '--ts-shape-foot-end': { draw: image, text: 'The right foot, the same one flipped.', used: 'tabs' },
      },
    },
    {
      title: 'Cut corner',
      values: {
        '--ts-shape-cut': { draw: inside(CUT, corner), text: 'The circle of the cut: half of the sign and the gap.', used: 'choice-card' },
        '--ts-shape-cut-ear': { draw: inside(CUT, corner), text: 'The two small circles that lead from the edge into the cut.', used: 'choice-card' },
        '--ts-shape-cut-inset': { draw: inside(CUT, length), text: 'Where the sign stands, from the top and from the side.', used: 'choice-card' },
        '--ts-shape-cut-mask': { draw: inside(CUT, mask), text: 'The ready mask of the plate.', used: 'choice-card' },
      },
    },
    {
      title: 'Arrow',
      values: {
        '--ts-shape-arrow-turn': { draw: turn, text: 'A quarter turn, for the arrow of a tooltip on each side.', used: 'tooltip' },
      },
    },
  ],
}

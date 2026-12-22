import type { Draw } from '../value-samples'
import { plain, scale, time, turn } from '../value-samples'
import type { ValueTableProps } from '../value-table'
import { EaseGraph } from './ease-graph'

const curve: Draw = (name) => <EaseGraph name={name} />

export const MOTION_VALUES: Omit<ValueTableProps, 'pillar'> = {
  at: { axis: 'sliding', label: 'Sliding of the values below', titles: { stretch: 'Stretch', glide: 'Glide', bounce: 'Bounce', off: 'Off' } },
  groups: [
    {
      title: 'Times',
      values: {
        '--ts-motion-duration-press-in': { draw: time, text: 'Down under your finger.', used: 'button' },
        '--ts-motion-duration-press-out': { draw: time, text: 'Back up.', used: 'button' },
        '--ts-motion-duration-hover-out': { draw: time, text: 'A hover fades after the pointer left. It comes at once.', used: 'button' },
        '--ts-motion-duration-follow': { draw: time, text: 'A tooltip runs after the pointer.', used: 'tooltip' },
        '--ts-motion-duration-choice': { draw: time, text: 'A dot appears, a color is chosen.', used: 'radio' },
        '--ts-motion-duration-fill': { draw: time, text: 'A bar grows, a slider follows.', used: 'slider' },
        '--ts-motion-duration-scene': { draw: time, text: 'A window comes in and goes out.', used: 'dialog' },
        '--ts-motion-duration-draw-in': { draw: time, text: 'A check is drawn.', used: 'checkbox' },
        '--ts-motion-duration-draw-out': { draw: time, text: 'The check is taken away.', used: 'checkbox' },
        '--ts-motion-duration-linger': { draw: time, text: 'How long a scrollbar stays after you stop.', used: 'scroll-area' },
        '--ts-motion-press-hold': { draw: time, text: 'How long Enter keeps a button down.', used: 'button' },
      },
    },
    {
      title: 'The pill',
      values: {
        '--ts-motion-duration-lead': { draw: time, text: 'The front edge of the chosen pill in a row.', used: 'toggle-group' },
        '--ts-motion-duration-trail': { draw: time, text: 'Its back edge, which catches up.', used: 'toggle-group' },
        '--ts-motion-duration-climb': { draw: time, text: 'The chosen pill in a list, in one piece.', used: 'nav' },
        '--ts-motion-duration-follow-lead': { draw: time, text: 'The front edge of the hover pill in a row.', used: 'toggle-group' },
        '--ts-motion-duration-follow-trail': { draw: time, text: 'The back edge of the hover pill.', used: 'toggle-group' },
        '--ts-motion-duration-follow-climb': { draw: time, text: 'The hover pill in a list.', used: 'menu' },
        '--ts-motion-slide-damping': { draw: plain, text: 'One is a spring without a swing. Less than one swings over the target.', used: 'toggle-group' },
      },
    },
    {
      title: 'Curves',
      values: {
        '--ts-motion-ease-hover': { draw: curve, text: 'Colors and small steps.', used: 'button' },
        '--ts-motion-ease-standard': { draw: curve, text: 'Starts at once and lands softly.', used: 'progress' },
        '--ts-motion-ease-out': { draw: curve, text: 'Something appears and comes to rest.', used: 'accordion' },
        '--ts-motion-ease-emphasized': { draw: curve, text: 'A window or a toast.', used: 'dialog' },
        '--ts-motion-ease-draw': { draw: curve, text: 'A pen that draws a check.', used: 'checkbox' },
        '--ts-motion-ease-elastic': { draw: curve, text: 'Goes too far and comes back, for tiny things.', used: 'radio' },
        '--ts-motion-ease-press-in': { draw: curve, text: 'A button on the way down.', used: 'button' },
        '--ts-motion-ease-press-out': { draw: curve, text: 'A button on the way up.', used: 'button' },
      },
    },
    {
      title: 'How far',
      values: {
        '--ts-motion-press-scale': { draw: scale, text: 'How small a pressed button gets.', used: 'button' },
        '--ts-motion-press-rest': { draw: scale, text: 'Almost one at rest, so the text does not jump by a pixel when a press starts.', used: 'button' },
        '--ts-motion-press-stretch': { draw: plain, text: 'One when a thumb may stretch under a finger, zero when motion is off.', used: 'switch' },
        '--ts-motion-grab-scale': { draw: scale, text: 'How much a handle grows while you hold it.', used: 'slider' },
        '--ts-motion-appear-scale': { draw: scale, text: 'A tooltip starts a little smaller.', used: 'tooltip' },
        '--ts-motion-appear-shift': { draw: plain, text: 'And a little lower.', used: 'tooltip' },
        '--ts-motion-swap-blur': { draw: plain, text: 'Two texts trade places through a soft blur.', used: 'tooltip' },
        '--ts-motion-flip': { draw: turn, text: 'An arrow turns over when a list opens.', used: 'select' },
      },
    },
    {
      title: 'Loops',
      values: {
        '--ts-motion-loop': { draw: time, text: 'One round of a spinner or a skeleton.', used: 'spinner' },
        '--ts-motion-spin': { draw: plain, text: 'A spinner turns, also when motion is off, because it says that work goes on.', used: 'spinner' },
        '--ts-motion-sweep': { draw: plain, text: 'A light runs over a bar without a measure.', used: 'progress' },
        '--ts-motion-pulse': { draw: plain, text: 'A skeleton breathes.', used: 'skeleton' },
      },
    },
  ],
}

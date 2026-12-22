import { color, drop, glass, layer, pile, shadow } from '../value-samples'
import type { ValueTableProps } from '../value-table'

export const DEPTH_VALUES: Omit<ValueTableProps, 'pillar'> = {
  groups: [
    {
      title: 'Fills',
      values: {
        '--ts-depth-sunken-bg': { draw: color, text: 'A place to put things in: a track, a block of code.', used: 'toggle-group' },
        '--ts-depth-base-bg': { draw: color, text: 'A panel that lies on the page.', used: 'card' },
        '--ts-depth-raised-bg': { draw: color, text: 'A card, and the chosen pill in a track.', used: 'card' },
        '--ts-depth-overlay-bg': { draw: color, text: 'Everything that opens over the page.', used: 'menu' },
        '--ts-depth-modal-bg': { draw: color, text: 'A window.', used: 'dialog' },
      },
    },
    {
      title: 'Shadows',
      values: {
        '--ts-depth-sunken-shadow': { draw: shadow, text: 'Nothing that lies in the page casts a shadow.', used: 'toggle-group' },
        '--ts-depth-base-shadow': { draw: shadow, text: 'A panel. In dark it has none, there the fill is enough.', used: 'card' },
        '--ts-depth-raised-shadow': { draw: shadow, text: 'A card and a raised button.', used: 'card' },
        '--ts-depth-overlay-shadow': { draw: shadow, text: 'A menu, a popover, a toast.', used: 'menu' },
        '--ts-depth-modal-shadow': { draw: shadow, text: 'A window, the highest of all.', used: 'dialog' },
        '--ts-depth-glow': { draw: shadow, text: 'The neon around things in the accent color. Zero wide until neon is on.', used: 'switch' },
      },
    },
    {
      title: 'Shadows that follow a shape',
      values: {
        '--ts-depth-raised-drop': { draw: drop, text: 'The shadow of a card for a plate that is cut or clipped, like the sliding pill.', used: 'toggle-group' },
        '--ts-depth-tint-drop': { draw: drop, text: 'The same for a pill in the accent color.', used: 'toolbar' },
      },
    },
    {
      title: 'Glass',
      values: {
        '--ts-depth-backdrop': { draw: glass, text: 'What happens to the page under a floating plate. Nothing, or a blur.', used: 'popover' },
      },
    },
    {
      title: 'Layers',
      values: {
        '--ts-depth-pile-step': { draw: pile, text: 'How much narrower each toast in a pile is than the one in front of it.', used: 'toast' },
        '--ts-depth-layer-popup': { draw: layer, text: 'Menus, popovers and windows.', used: 'menu' },
        '--ts-depth-layer-toast': { draw: layer, text: 'A toast stays above a window.', used: 'toast' },
        '--ts-depth-layer-tooltip': { draw: layer, text: 'The top layer, kept for a tooltip.', used: '' },
      },
    },
  ],
}

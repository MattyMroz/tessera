import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Tessera',
  group: 'Layout',
  summary: 'The root of an app. It sets the theme and keeps the things that exist once on a page.',
  inRow: false,
  parts: {
    Tessera: {
      mode: 'Light or dark. Without it the page follows the system.',
      accent: 'The color of the main button, of marks that are on and of progress: ink, one of nineteen named colors or your own.',
      corners: 'How round every corner of the library is.',
      size: 'The step that every control starts from.',
      motion: 'Turns every movement on or off. A system that asks for less motion wins.',
      platform: 'An app keeps the arrow over its controls, a site shows the hand.',
      toastLabel: 'The name of the place where toasts stand, for screen readers.',
      children: 'The whole app.',
    },
  },
  examples: [],
  keyboard: [],
  sources: [],
}

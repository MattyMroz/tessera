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
      link: 'The component that moves between the pages of the app, for example the Link of Next. It takes href and passes the rest on to its tag. Without it every address loads its page anew.',
      children: 'The whole app.',
    },
  },
  examples: [],
  keyboard: [],
  sources: [],
}

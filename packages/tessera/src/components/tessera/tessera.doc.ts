import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Tessera',
  group: 'Layout',
  summary: 'The root of an app. It sets the theme and keeps the things that exist once on a page.',
  inRow: false,
  parts: {
    Tessera: {
      mode: 'Light, dark or system, which follows the screen of the person and is the default. What a person has chosen with useTheme wins over it, on this and on every other axis.',
      accent: 'The color of the main button, of marks that are on and of progress: ink, one of nineteen named colors or your own.',
      corners: 'How round every corner of the library is.',
      size: 'The step that every control starts from.',
      motion: 'Turns every movement on or off. A system that asks for less motion wins.',
      platform: 'An app keeps the arrow over its controls, a site shows the hand.',
      link: 'The component that moves between the pages of the app, for example the Link of Next, given through a file that begins with use client. It takes href and passes the rest on to its tag. Without it every address loads its page anew.',
      toastLabel: 'The name of the place where toasts stand, for screen readers.',
      children: 'The whole app.',
    },
  },
  examples: [
    {
      demo: 'Extremes',
      title: 'What the page shows',
      text: 'useTheme gives the whole choice, the mode that is seen now and choose, which saves a change in this browser; undefined forgets it. On a page from a server put ThemeScript in the head. It takes the same look and a nonce, and paints the page before the first frame, so Tessera needs no look of its own. The html tag needs suppressHydrationWarning, because the script writes on it before React.',
    },
  ],
  keyboard: [],
  sources: [],
}

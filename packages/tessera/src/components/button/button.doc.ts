import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Button',
  group: 'Buttons',
  summary: 'An action that happens now. One solid button leads a view and the others step back.',
  inRow: true,
  parts: {
    Button: {
      variant: 'How much the button stands out: solid leads, soft is the usual second choice, raised sits on a busy ground, ghost shows its fill only under the pointer.',
      tone: 'Danger, for an action that destroys something. Only soft and ghost take it, so a red button never shouts.',
      children: 'What the button does, as a verb.',
      icon: 'An icon before the label, or alone together with a label for readers.',
      iconEnd: 'An icon after the label, for example a chevron when the button opens something.',
      label: 'The name for screen readers. An icon alone needs it.',
      hug: 'Makes the button as narrow as its label instead of keeping the smallest width.',
      busy: 'Ignores the next click and keeps the width and the focus. The spinner comes after a short wait, so a quick answer does not blink.',
      shortcut: 'The keys that click the button from anywhere on the page, written for the system of the reader, for example Mod+S. A tooltip shows them.',
      disabled: 'Takes the button out of use and out of the tab order. A button in a field that is off is off too.',
      href: 'An address. The button becomes a link and looks the same.',
      onClick: 'Runs when the button is used with the mouse, a finger or the keyboard.',
    },
  },
  examples: [
    { demo: 'Icons', title: 'Icons', text: 'An icon stands a little closer to the edge than a label does, the same before and after it, so both sides look equal.' },
    { demo: 'Danger', title: 'Destroying', text: 'Red words on a pale plate. The confirmation belongs in an alert dialog.' },
    { demo: 'Busy', title: 'Waiting', text: 'The button waits for the answer without changing its width, and a second click sends nothing.' },
    { demo: 'Shortcuts', title: 'With the keyboard', text: 'The keys do what a click does, unless a window covers the button. The tooltip shows them next to the name.' },
    { demo: 'Extremes', title: 'Edges', text: 'Disabled, busy, a very long label and a link.' },
  ],
  keyboard: [
    { keys: 'Enter', does: 'Runs the action.' },
    { keys: 'Space', does: 'Runs the action when the key is let go.' },
  ],
  sources: [
    { title: 'Haz on the inner edge of a capsule', url: 'https://x.com/diegohaz/status/2126399656791822658', took: 'The label keeps a quarter of the corner more distance.' },
    { title: 'Anant on a button that gives way', url: 'https://x.com/HeyAnantJ/status/2129296602762551708', took: 'The whole button bends a little, quickly in and slowly out.' },
    { title: 'uiarc button', url: 'https://uiarc.dev/components/button', took: 'Waiting keeps the focus and the width.' },
  ],
}

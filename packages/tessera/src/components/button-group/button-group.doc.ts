import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Button group',
  group: 'Buttons',
  summary: 'Buttons that belong together, joined into one shape. One highlight rides between them.',
  inRow: true,
  parts: {
    ButtonGroup: {
      label: 'What the buttons do together, for screen readers.',
      children: 'The buttons, all with one look. A Menu with its button and a Select fit too.',
    },
  },
  examples: [
    { demo: 'Looks', title: 'Looks', text: 'Solid, soft and raised. A group keeps one look.' },
    { demo: 'WithSelect', title: 'With a select', text: 'A choice and the button that uses it.' },
    { demo: 'Extremes', title: 'Edges', text: 'One button, one that is off, one that destroys, one that works and names that do not fit.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Goes from button to button.' },
    { keys: 'Enter or Space', does: 'Uses the button.' },
  ],
  sources: [
    { title: 'uiarc button group', url: 'https://uiarc.dev/components/button-group', took: 'One surface for all buttons and one highlight that travels between them.' },
    { title: 'Eli Akuratli on one highlight', url: 'https://x.com/eliakuratli/status/2131676445084983698', took: 'The highlight rides across the gap between two buttons.' },
  ],
}

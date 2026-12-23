import type { ElementDoc } from '../../../../../../src/doc'

export const doc: ElementDoc = {
  title: 'Button',
  group: 'Buttons',
  summary: 'An action that runs when it is pressed.',
  inRow: true,
  parts: {
    Button: {
      children: 'The name of the action.',
      variant: 'How much the button stands out.',
      tone: 'danger marks an action that destroys something.',
      icon: 'A sign before the name, or alone.',
      label: 'The name for screen readers, needed when there is only an icon.',
      busy: 'A spinner takes the place of the icon and a second press does nothing.',
      onClick: 'Runs when the button is pressed.',
    },
  },
  examples: [],
  keyboard: [{ keys: 'Enter, Space', does: 'Runs the action.' }],
  sources: [],
}

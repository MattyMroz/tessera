import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Switch',
  group: 'Choices',
  summary: 'A setting that works the moment it is moved. In a form that is sent later use a checkbox.',
  inRow: true,
  parts: {
    Switch: {
      children: 'What is turned on. The whole line can be clicked.',
      description: 'A quiet sentence under the words.',
      label: 'The name for screen readers, when there are no words beside the switch.',
      checked: 'On or off, when the app keeps it.',
      defaultChecked: 'On at the start, when the switch keeps it itself.',
      onCheckedChange: 'Runs with the new state.',
      name: 'The name under which a form sends it.',
      value: 'What the form sends when it is on.',
      required: 'The form does not go while it is off.',
      disabled: 'Takes the switch out of use.',
    },
  },
  examples: [
    { demo: 'Described', title: 'With descriptions', text: 'The switch stays level with the first line.' },
    { demo: 'Extremes', title: 'Edges', text: 'Switches without words, switches that are off and long words.' },
  ],
  keyboard: [
    { keys: 'Space', does: 'Moves the switch.' },
    { keys: 'Enter', does: 'Moves the switch.' },
  ],
  sources: [
    { title: 'uiarc switch', url: 'https://uiarc.dev/components/switch', took: 'The words beside it are a part of what you click.' },
    { title: 'Kevi on one geometry of all choices', url: 'https://x.com/keviduk/status/2115445879725256843', took: 'The thumb is three quarters of the track.' },
  ],
}

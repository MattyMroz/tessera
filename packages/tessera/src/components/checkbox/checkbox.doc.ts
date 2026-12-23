import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Checkbox',
  group: 'Choices',
  summary: 'One thing that is on or off, sent together with the rest of a form. A switch works at once.',
  inRow: true,
  parts: {
    Checkbox: {
      children: 'What is turned on. The whole line can be clicked.',
      description: 'A quiet sentence under the words.',
      label: 'The name for screen readers, when there are no words beside the box.',
      checked: 'On or off, when the app keeps it.',
      defaultChecked: 'On at the start, when the box keeps it itself.',
      onCheckedChange: 'Runs with the new state.',
      mixed: 'Some of the things under it are on. The box shows a dash.',
      name: 'The name under which a form sends it.',
      value: 'What the form sends, and what the group lists.',
      required: 'The form does not go without it.',
      disabled: 'Takes the box out of use.',
    },
    CheckboxGroup: {
      label: 'The name of the group for screen readers, when no Field gives it.',
      chosenItems: 'The values that are on, when the app keeps them.',
      defaultChosenItems: 'The values that are on at the start.',
      onChosenItemsChange: 'Runs with the values that are on after every change.',
      disabled: 'Takes the whole group out of use.',
      children: 'The boxes.',
    },
  },
  examples: [
    { demo: 'AllOfThem', title: 'All of them', text: 'The first box stands for the others and shows a dash when only some are on.' },
    { demo: 'Described', title: 'With a description', text: 'The box stays level with the first line.' },
    { demo: 'Extremes', title: 'Edges', text: 'Boxes without words, boxes that are off and words that take two lines.' },
  ],
  keyboard: [
    { keys: 'Space', does: 'Turns the box on or off.' },
    { keys: 'Tab', does: 'Goes to the next box.' },
  ],
  sources: [
    { title: 'uiarc checkbox', url: 'https://uiarc.dev/components/checkbox', took: 'The tick is drawn, and the dash stands in the same place.' },
    { title: 'Haz on the contrast of a chosen box', url: 'https://x.com/diegohaz/status/2117930076243185814', took: 'The edge of an empty box is dark enough to be seen.' },
  ],
}

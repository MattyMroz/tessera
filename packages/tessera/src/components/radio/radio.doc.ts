import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Radio',
  group: 'Choices',
  summary: 'One choice out of a few that need more words than a tile can hold.',
  inRow: true,
  parts: {
    RadioGroup: {
      label: 'The name of the choice for screen readers, when no Field gives it.',
      value: 'The chosen value, when the app keeps it. Null means that nothing is chosen.',
      defaultValue: 'The value chosen at the start.',
      onValueChange: 'Runs with the new value after every choice.',
      name: 'The name under which a form sends the value.',
      required: 'The form does not go without a choice.',
      disabled: 'Takes the whole group out of use.',
      children: 'The choices.',
    },
    Radio: {
      value: 'What the group reports when this one is chosen.',
      children: 'The words of the choice. The whole line can be clicked.',
      description: 'A quiet sentence under the words.',
      label: 'The name for screen readers, when there are no words beside the circle.',
      disabled: 'Takes this one choice out of use.',
    },
  },
  examples: [
    { demo: 'Described', title: 'With descriptions', text: 'The circle stays level with the first line.' },
    { demo: 'Extremes', title: 'Edges', text: 'Nothing chosen, one choice that is off and a group that is off.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Comes to the chosen circle and leaves the group.' },
    { keys: 'Arrows', does: 'Choose the next or the previous one and go round at the end.' },
    { keys: 'Space', does: 'Chooses the first one when nothing is chosen yet.' },
  ],
  sources: [{ title: 'uiarc radio group', url: 'https://uiarc.dev/components/radio-group', took: 'The old dot leaves while the new one grows.' }],
}

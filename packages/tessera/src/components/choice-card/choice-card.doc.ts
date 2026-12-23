import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Choice card',
  group: 'Choices',
  summary: 'A choice that needs a sentence, a price or a picture beside its name. The whole card is the control.',
  inRow: false,
  parts: {
    ChoiceCardGroup: {
      many: 'Any number of cards can be chosen. Without it a choice takes the place of the last one.',
      columns: 'How many cards stand beside each other, or "fit" for as many as there is room for. Without it they stand under each other.',
      label: 'The name of the choice for screen readers, when no Field gives it.',
      value: 'The chosen value, when the app keeps it.',
      defaultValue: 'The value chosen at the start.',
      onValueChange: 'Runs with the new value after every choice.',
      chosenItems: 'The chosen values of a group with many, when the app keeps them.',
      defaultChosenItems: 'The values chosen at the start in a group with many.',
      onChosenItemsChange: 'Runs with all the chosen values after every change.',
      name: 'The name under which a form sends the value.',
      required: 'The form does not go without a choice.',
      disabled: 'Takes the whole group out of use.',
      children: 'The cards.',
    },
    ChoiceCard: {
      value: 'What the group reports when this one is chosen.',
      icon: 'A picture in front of the title.',
      title: 'The name of the choice.',
      description: 'A quiet sentence under the title.',
      children: 'What stands under the words: a price, a list, a picture. Nothing in it can be clicked on its own.',
      checked: 'Whether a card without a group is chosen, when the app keeps it.',
      defaultChecked: 'Whether a card without a group is chosen at the start.',
      onCheckedChange: 'Runs when a card without a group is chosen or not any more.',
      name: 'The name under which a form sends a card of a group with many, or a card without a group.',
      disabled: 'Takes this one card out of use.',
    },
  },
  examples: [
    { demo: 'Many', title: 'More than one', text: 'As many beside each other as there is room for.' },
    { demo: 'Prices', title: 'With a price', text: 'What the choice costs stands under its words.' },
    { demo: 'Alone', title: 'Without a group', text: 'One card that is chosen or not.' },
    { demo: 'Extremes', title: 'Edges', text: 'A long title, no description, one card that is off and a group that is off.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Comes to the chosen card of a group with one choice, and to every card of a group with many.' },
    { keys: 'Arrows', does: 'Choose the next or the previous card of a group with one choice.' },
    { keys: 'Space', does: 'Chooses the card, and in a group with many also takes the choice back.' },
  ],
  sources: [
    { title: 'Haz, card with a cut corner', url: 'https://x.com/diegohaz/status/2130820943236730979', took: 'The sign on the corner and the cut around it with the same middle.' },
    { title: 'uiarc radio cards', url: 'https://uiarc.dev/components/radio-cards', took: 'A price under the words.' },
    { title: 'Radix checkbox cards', url: 'https://www.radix-ui.com/themes/docs/components/checkbox-cards', took: 'The whole card answers a click, and the cards take as many columns as fit.' },
  ],
}

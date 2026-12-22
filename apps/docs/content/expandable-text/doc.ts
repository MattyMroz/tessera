import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'expandable-text',
  title: 'Expandable text',
  group: 'Display',
  summary: 'A long text that shows its first lines and opens on request. A short one has no button at all.',
  use: ['A description in a list or a card, when most people need only the beginning.', 'A comment of any length.'],
  avoid: ['A part with its own title. Use Accordion.', 'Something that everybody has to read. Show all of it.'],
  variants: [
    { id: 'A', demo: 'Folded', title: 'Folded first', good: ['The list stays short, and the fade says that there is more.'], bad: ['One more click for those who read everything.'], pick: true },
    { id: 'B', demo: 'Open', title: 'Open first', good: ['Nothing is hidden.'], bad: ['A page of such texts is long.'] },
  ],
  examples: [],
  parts: [
    {
      name: 'ExpandableText',
      text: 'The text and its button.',
      props: [
        { name: 'lines', type: 'number', required: true, text: 'How many lines are shown at first.' },
        { name: 'moreLabel, lessLabel', type: 'string', required: true, text: 'The two words of the button.' },
        { name: 'defaultOpen', type: 'boolean', default: 'false', text: 'Starts with the whole text.' },
      ],
    },
  ],
  keys: [['Tab', 'Goes to the button, when there is one.'], ['Enter, Space', 'Opens or folds the text.']],
  pillars: ['Type: the height is counted in lines, so no line is cut in half.', 'Motion: the text opens in one frame, because a growing height would move the page under the eye.'],
}

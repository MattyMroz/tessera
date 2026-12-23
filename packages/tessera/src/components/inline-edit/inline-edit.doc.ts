import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Inline edit',
  group: 'Fields',
  summary: 'Text that is written in its place. It looks like the text around it, and no letter moves when you start to write.',
  inRow: true,
  parts: {
    InlineEdit: {
      label: 'The name for screen readers.',
      value: 'The saved text, when the app keeps it.',
      defaultValue: 'The text at the start, when the element keeps it itself.',
      onValueChange: 'Runs with the new text once it is saved.',
      placeholder: 'What stands there while the text is empty.',
      required: 'An empty text is not saved and the old one comes back.',
      disabled: 'Makes it plain text.',
    },
  },
  examples: [
    { demo: 'InHeadings', title: 'In headings', text: 'It takes the size and the weight of the text it stands in.' },
    { demo: 'Extremes', title: 'Edges', text: 'A title that does not fit, an empty text and one that is off.' },
  ],
  keyboard: [
    { keys: 'Enter', does: 'Saves the text.' },
    { keys: 'Escape', does: 'Brings the old text back.' },
    { keys: 'Tab', does: 'Saves the text and goes on.' },
  ],
  sources: [{ title: 'Atlassian inline edit', url: 'https://atlassian.design/components/inline-edit/examples', took: 'Leaving the text saves it.' }],
}

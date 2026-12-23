import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Tag',
  group: 'Content',
  summary: 'A word that was added and can be taken away.',
  inRow: true,
  parts: {
    Tag: {
      children: 'The word.',
      icon: 'An icon before it.',
      removeLabel: 'The name of the cross for screen readers, for example Remove Fantasy.',
      onRemove: 'Runs when the cross is used.',
      disabled: 'Keeps the tag and takes the cross out of use.',
    },
  },
  examples: [{ demo: 'Extremes', title: 'Edges', text: 'An icon, a tag that is off and a sentence that does not fit.' }],
  keyboard: [{ keys: 'Enter', does: 'Takes the tag away when the cross has the focus.' }],
  sources: [{ title: 'uibrik tag input', url: 'https://uibrik.com/components/tag-input', took: 'The corner of the cross follows the corner of the tag.' }],
}

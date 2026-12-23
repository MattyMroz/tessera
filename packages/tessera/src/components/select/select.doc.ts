import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Select',
  group: 'Fields',
  summary: 'One value from a short list. The list opens over the field with the chosen words on the words of the field.',
  inRow: true,
  parts: {
    Select: {
      items: 'What can be chosen: { id, title } and, when needed, icon, end, description and disabled. A group is { title, items }.',
      label: 'The name for screen readers when the select stands without a Field.',
      placeholder: 'Quiet words that stand there until something is chosen.',
      empty: 'What the list says when there is nothing in it. Without it an empty list does not open.',
      value: 'The id of the chosen item, when the app decides. Null is nothing.',
      defaultValue: 'The id of the item that is chosen at the start.',
      onValueChange: 'Runs with the id of the newly chosen item.',
      open: 'Whether the list is open, when the app decides.',
      defaultOpen: 'Whether the list is open at the start.',
      onOpenChange: 'Runs when the list opens and when it closes.',
      name: 'The name under which a form sends the value.',
      required: 'A form does not go out until something is chosen.',
      disabled: 'Takes the select out of use.',
    },
  },
  examples: [
    { demo: 'Long', title: 'Many items', text: 'The list scrolls inside and starts at the chosen item. Above twenty items take a Combobox.' },
    { demo: 'Extremes', title: 'Edges', text: 'Off, a value that is too long, an empty list and an open one.' },
  ],
  keyboard: [
    { keys: 'Enter, Space or Down', does: 'Opens the list at the chosen item.' },
    { keys: 'Up and Down', does: 'Go from item to item.' },
    { keys: 'Letters', does: 'Go to the next item that starts with them, also while the list is closed.' },
    { keys: 'Escape', does: 'Closes the list and changes nothing.' },
  ],
  sources: [
    { title: 'uiarc select', url: 'https://uiarc.dev/components/select', took: 'The tick stands before the name, in the place of an icon.' },
    { title: 'Base UI select', url: 'https://base-ui.com/react/components/select', took: 'The list lies on the field like the menus of macOS.' },
  ],
  exceptions: [{ what: 'measures', file: 'select-drive.ts', reason: 'The chosen words can lie on the words of the field only when both places are measured.' }],
}

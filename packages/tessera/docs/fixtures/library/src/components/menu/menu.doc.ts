import type { ElementDoc } from '../../../../../../src/doc'

export const doc: ElementDoc = {
  title: 'Menu',
  group: 'Lists',
  summary: 'A list of actions that opens from a button.',
  inRow: false,
  parts: {
    Menu: {
      trigger: 'The element that opens the menu.',
      children: 'Rows and lines.',
      open: 'Whether the menu is open, when the app holds the state.',
      onOpenChange: 'Runs when the menu opens or closes.',
    },
    MenuItem: {
      children: 'The name of the action.',
      onSelect: 'Runs when the row is chosen.',
      href: 'Where the row leads, instead of running an action.',
      icon: 'A sign before the name.',
      tone: 'Danger marks an action that destroys something.',
      shortcut: 'The keys that run the same action without the menu.',
    },
  },
  examples: [{ demo: 'Short', title: 'Short', text: 'One action is enough.' }],
  keyboard: [
    { keys: 'ArrowDown, ArrowUp', does: 'Moves to the next or the previous row.' },
    { keys: 'Escape', does: 'Closes the menu and gives the focus back.' },
  ],
  sources: [{ title: 'Base UI Menu', url: 'https://base-ui.com/react/components/menu', took: 'The keyboard.' }],
}

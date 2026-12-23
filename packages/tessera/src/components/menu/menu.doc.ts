import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Menu',
  group: 'Lists',
  summary: 'Actions behind one button. One highlight rides from row to row, and a submenu waits for a pointer that goes to it across the corner.',
  inRow: true,
  parts: {
    Menu: {
      trigger: 'The button that opens it.',
      open: 'Whether it is open, when the app decides.',
      defaultOpen: 'Whether it is open at the start.',
      onOpenChange: 'Runs when it opens and when it closes.',
      children: 'The rows.',
    },
    MenuItem: {
      children: 'What the row does, as a verb.',
      icon: 'An icon before the name. All names of one menu start on one line, also of the rows without an icon.',
      description: 'One quiet line under the name.',
      shortcut: 'The keys that do the same, written for the system of the reader, for example Mod+D.',
      tone: 'Danger, for an action that destroys something.',
      disabled: 'Takes the row out of use and leaves it readable.',
      onSelect: 'Runs when the row is chosen. The menu closes.',
    },
    MenuCheckItem: {
      children: 'What is on or off.',
      checked: 'Whether it is on, when the app decides.',
      defaultChecked: 'Whether it is on at the start.',
      onCheckedChange: 'Runs with the new state. The menu stays open.',
      description: 'One quiet line under the name.',
      shortcut: 'The keys that do the same.',
      disabled: 'Takes the row out of use.',
    },
    MenuGroup: { title: 'The quiet title of these rows.', children: 'The rows.' },
    MenuRadioGroup: {
      title: 'The quiet title of these rows.',
      value: 'The chosen row, when the app decides.',
      defaultValue: 'The row that is chosen at the start.',
      onValueChange: 'Runs with the value of the chosen row.',
      children: 'The rows, one MenuRadioItem each.',
    },
    MenuRadioItem: {
      value: 'The value of the row.',
      children: 'Its name.',
      description: 'One quiet line under the name.',
      shortcut: 'The keys that do the same.',
      disabled: 'Takes the row out of use.',
    },
    MenuSubmenu: {
      title: 'The name of the row that opens the next menu.',
      icon: 'An icon before the name.',
      disabled: 'Takes the row out of use.',
      children: 'The rows of the next menu.',
    },
    MenuLine: {},
  },
  examples: [
    { demo: 'Long', title: 'Many rows', text: 'The menu is never higher than the free room, and it scrolls inside.' },
    { demo: 'Extremes', title: 'Edges', text: 'Names and addresses that do not fit, a row that is off and a very short one.' },
  ],
  keyboard: [
    { keys: 'Enter, Space or Down', does: 'Opens the menu and goes to the first row.' },
    { keys: 'Up and Down', does: 'Go from row to row and around the ends.' },
    { keys: 'Right and Left', does: 'Open and close a submenu.' },
    { keys: 'Letters', does: 'Go to the next row that starts with them.' },
    { keys: 'Escape', does: 'Closes the menu and gives the focus back to its button.' },
  ],
  sources: [
    { title: 'Best Designs on menus', url: 'https://x.com/bestdesignsonx/status/2129486002326831425', took: 'The rows and the corners of the window have one middle.' },
    { title: 'uiarc dropdown menu', url: 'https://uiarc.dev/components/dropdown-menu', took: 'One highlight rides after the pointer.' },
    { title: 'Emil Kowalski on motion', url: 'https://emilkowal.ski/ui/you-dont-need-animations', took: 'The menu opens at once.' },
  ],
}

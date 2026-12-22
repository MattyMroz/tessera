import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'search-field',
  title: 'Search field',
  group: 'Inputs',
  summary: 'A field that finds things. A shortcut brings you in, Escape clears it, and nothing in it moves when you start to type.',
  use: ['Filtering a list that is already on the screen.', 'Asking a server for results.', 'One search for a whole app, reached with a shortcut.'],
  avoid: ['One answer out of a known list. Use Combobox.', 'Running commands and jumping between pages. Use Command.', 'Any text that is not a search. Use Input.'],
  variants: [
    {
      id: 'A',
      demo: 'Shortcut',
      title: 'With a shortcut',
      good: ['Known to everyone at first sight.', 'The shortcut teaches itself and gives its place to the cross once you type.'],
      bad: ['The shortcut keeps its room at the end, so a narrow field shows less of a long text.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'OnDemand',
      title: 'Button that searches',
      good: ['Says that nothing happens until you ask, which suits a slow or paid search.', 'Works with one hand on a phone.'],
      bad: ['One step more than results that change as you type.', 'A dark dot in every search draws the eye.'],
    },
    {
      id: 'C',
      demo: 'Compact',
      title: 'Icon that opens',
      good: ['Takes the room of one button in a crowded bar.', 'The magnifier stays under the pointer when the field opens.'],
      bad: ['Hides the search, so fewer people use it.', 'The bar has to keep the width of the open field free.'],
    },
  ],
  examples: [
    { demo: 'Remote', title: 'Results from a server', text: 'While the answer is on its way, a spinner stands exactly where the magnifier was. The old results stay until the new ones come.' },
    { demo: 'Scope', title: 'Where to look', text: 'In a ButtonGroup the field joins a Select, as Input does.' },
    { demo: 'States', title: 'Empty, filled, searching, off', text: 'The cross appears with the first letter. Control+Z brings back a text that was cleared by mistake.' },
    { demo: 'Sizes', title: 'Sizes', text: 'The five heights of every control. The cross keeps the same distance to the end in all of them.' },
  ],
  parts: [
    {
      name: 'SearchField',
      text: 'One search. Takes the props of Input, except its type, start and end.',
      props: [
        { name: 'clearLabel', type: 'string', required: true, text: 'Name of the cross for a screen reader.' },
        { name: 'value, defaultValue', type: 'string', text: 'Controlled or starting text.' },
        { name: 'onValueChange', type: '(value: string) => void', text: 'The text after every change, for results that follow the typing.' },
        { name: 'onSearch', type: '(value: string) => void', text: 'The text when Enter or the button asks, and an empty text when the field is cleared.' },
        { name: 'shortcut', type: 'string', text: "Keys that focus the field from anywhere, such as '/' or 'mod+k'. Mod is Command on a Mac and Control elsewhere." },
        { name: 'loading', type: 'string', text: 'What the app waits for. Shows a spinner in the place of the magnifier.' },
        { name: 'variant', type: "'field' | 'button' | 'icon'", default: "'field'", text: 'A plain field, a field with a button, or an icon that opens into a field.' },
        { name: 'searchLabel', type: 'string', text: 'Name of the button. Only with variant="button".' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height, text, icons and the shortcut together.' },
        { name: 'aria-label', type: 'string', text: 'Name of the field. Not needed next to a FieldLabel.' },
      ],
    },
  ],
  keys: [
    ['The shortcut', 'Moves the focus to the field and selects its text. A single letter or sign waits while you type somewhere else.'],
    ['Escape', 'Clears the text. On an empty field it closes the window around it.'],
    ['Enter', 'Asks for the results and sends the form around the field.'],
    ['Control Z', 'Brings back the cleared text.'],
  ],
  pillars: [
    'Size: the height, the text and the icon of Input. The shortcut and the cross are smaller by the same rim on every side.',
    'Shape: the cross, the shortcut and the button share their center with the round end of the field.',
    'State: the cross is gray like the magnifier and turns black under the pointer.',
    'Motion: the cross grows in from nine tenths, the shortcut fades. The width changes in one frame or not at all.',
  ],
}

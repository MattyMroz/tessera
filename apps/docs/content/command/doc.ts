import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'command',
  title: 'Command',
  group: 'Navigation',
  summary: 'A palette that finds any command by a few letters and runs it, without a hand leaving the keyboard.',
  use: [
    'An app with more actions than fit in its menus.',
    'Going to one of many places by name: chapters, projects, people.',
    'A second way to a command that also has a button.',
  ],
  avoid: [
    'The only way to a command. Someone who does not know its name will not find it.',
    'Choosing a value in a form. Use Combobox.',
    'Five actions of one thing. Use Menu.',
  ],
  variants: [
    {
      id: 'A',
      demo: 'Tiles',
      title: 'A list on a frame',
      good: ['The field, the list and the hints are three clear places.', 'The frame holds the hints and the number of results without a line between them.'],
      bad: ['The tallest of the three.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Plain',
      title: 'One surface',
      good: ['The smallest that still does everything.', 'Looks like a large menu, so it needs no explanation.'],
      bad: ['Needs a line to part the field from the list.', 'Nothing tells a new person about the keys.'],
    },
    {
      id: 'C',
      demo: 'Embedded',
      title: 'In the page',
      good: ['Always there: nothing to open and no shortcut to know.', 'Fits in a sidebar, a card or a sheet.'],
      bad: ['Takes its place all the time.', 'Close to Combobox: it runs something, and does not keep a value.'],
    },
  ],
  examples: [
    {
      demo: 'Preview',
      title: 'Recent ones and pages',
      text: 'Recent commands stand first. “Open a chapter” opens a list of 48 in the same place, and Backspace in the empty field goes back.',
    },
    { demo: 'Hotkey', title: 'A shortcut', text: 'useHotkey, from tessera/behavior/hotkey, calls a function for a shortcut. The palette listens to nothing by itself, so the app decides which keys to give away.' },
    { demo: 'Remote', title: 'Search on a server', text: 'The spinner takes the place of the magnifier and the old results stay until the new ones come, so the list does not flash.' },
  ],
  parts: [
    {
      name: 'Command',
      text: 'The palette as a part of the page. Fills the width of the element around it.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Names the field and the list.' },
        { name: 'groups', type: 'readonly CommandGroup[]', required: true, text: 'Groups of options: { label?, options }. A group without a label has no heading.' },
        { name: 'placeholder', type: 'string', required: true, text: 'The text of the empty field.' },
        { name: 'empty', type: 'ReactNode', required: true, text: 'Shown when nothing matches.' },
        { name: 'loading', type: 'string', text: 'Shows a spinner in place of the magnifier. The text names it.' },
        { name: 'recent', type: '{ label, ids }', text: 'The options with these ids come first while the field is empty.' },
        { name: 'hints', type: 'ReactNode', text: 'CommandHint parts at the bottom. Hidden on a touch screen.' },
        { name: 'status', type: '(found: number) => string', text: 'The number of results as a text, shown at the bottom and announced.' },
        { name: 'rows', type: 'number', default: 'up to 8', text: 'The height of the list. Half a row more shows that there is more.' },
        { name: 'variant', type: "'tiles' | 'plain'", default: "'tiles'", text: 'A list on a frame, or one surface.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'The size of the rows.' },
        { name: 'search', type: '(groups, query) => groups', text: 'Another way to search. Return the groups unchanged when a server does it.' },
        { name: 'onQueryChange', type: '(query: string) => void', text: 'The text changed.' },
        { name: 'onSelect', type: '(option: CommandOption) => void', text: 'Any command ran. A place to remember the recent ones.' },
      ],
    },
    {
      name: 'CommandDialog',
      text: 'The same palette in a window over the page. Takes the props of Command and closes before it runs a command.',
      props: [
        { name: 'open', type: 'boolean', required: true, text: 'Whether the window is open.' },
        { name: 'onOpenChange', type: '(open: boolean) => void', required: true, text: 'The window wants to open or close.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: "'xl'", text: 'Larger than in the page, because it is the only thing on the screen.' },
      ],
    },
    {
      name: 'CommandHint',
      text: 'One key and what it does, for hints.',
      props: [
        { name: 'keys', type: 'readonly string[]', required: true, text: 'The keys, each on its own cap.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'What they do.' },
      ],
    },
    {
      name: 'useHotkey',
      text: 'A hook from tessera/behavior/hotkey, not a part. Calls a function for a shortcut pressed anywhere on the page.',
      props: [
        { name: 'hotkey', type: 'string', required: true, text: "The shortcut, such as 'Mod+K'. Mod is Command on Apple and Control elsewhere." },
        { name: 'onPress', type: '() => void', required: true, text: 'What it does, usually opens and closes the palette.' },
      ],
    },
  ],
  keys: [
    ['Arrow Down, Arrow Up', 'The next or the previous option. After the last one comes the first.'],
    ['Enter', 'Runs the command, or opens its page.'],
    ['Backspace', 'In an empty field: back from a page.'],
    ['Escape', 'One step at a time: clears the field, leaves the page, closes the window.'],
  ],
  pillars: [
    'Sliding: one pill for the keyboard and the pointer. At the edge it stands still and the rows slide under it.',
    'Size: the height is counted in rows and never changes while people type.',
    'Shape: a row, the list and the frame have one centre in every corner.',
    'Motion: the window is there in 50 ms, because it answers a key.',
  ],
}

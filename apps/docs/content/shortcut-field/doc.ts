import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'shortcut-field',
  title: 'Shortcut field',
  group: 'Inputs',
  summary: 'A field you fill by pressing the keys themselves. Each one appears as you hold it, and the same function that records them listens for them later.',
  use: ['Letting people choose the keys of an action.', 'A list of all shortcuts of an app.'],
  avoid: ['Showing a shortcut that cannot be changed. Use Kbd.', 'Typing a letter or a number. Use Input.', 'Screens for phones only: without a keyboard there is nothing to record.'],
  variants: [
    {
      id: 'A',
      demo: 'Apart',
      title: 'Keys apart',
      good: ['Every held key shows up as its own cap, so you see what has been heard.', 'It is a field like the others: it has a label, an error and a cross.'],
      bad: ['Four keys need two lines in a field narrower than 200 px.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Joined',
      title: 'One cap',
      good: ['Written the way menus write it, so it reads as one shortcut.', 'One white shape instead of three makes a long form calmer.'],
      bad: ['While you hold the keys, a new one is harder to notice.', 'A long shortcut ends with an ellipsis instead of a second line.'],
    },
    {
      id: 'C',
      demo: 'InRow',
      title: 'Keys in a row',
      good: ['Twenty shortcuts under each other stay light: there is no gray field in every row.', 'Takes only the room of the keys.'],
      bad: ['Nothing says that the keys can be changed until the pointer is over them.', 'No cross: Backspace is the only way to clear them.'],
    },
  ],
  examples: [
    { demo: 'Working', title: 'Record it, then use it', text: 'useShortcut listens for exactly what the field has recorded. useShortcutCaps gives the same names to a Kbd in a button or a menu.' },
    { demo: 'OtherKeyboard', title: 'Names of another keyboard', text: 'The app translates the names that are printed on the keys. The saved value stays the same in every language.' },
    { demo: 'States', title: 'Empty, set, taken, off', text: 'The field does not know the other shortcuts of the app. The app compares the saved texts and marks the field as invalid.' },
    { demo: 'Sizes', title: 'Sizes', text: 'The five heights of every control. The caps keep the same rim on every side in all of them.' },
  ],
  parts: [
    {
      name: 'ShortcutField',
      text: 'One shortcut. In a Field it takes the label, the description and the error from it.',
      props: [
        { name: 'placeholder', type: 'string', required: true, text: 'What stands in the place of an empty shortcut.' },
        { name: 'recordingLabel', type: 'string', required: true, text: 'What stands there while the field waits for the keys, and what a screen reader says then.' },
        { name: 'clearLabel', type: 'string', required: true, text: 'Name of the cross for a screen reader. Not allowed with variant="inline", which has no cross.' },
        { name: 'value, defaultValue', type: 'string', text: "Controlled or starting keys: 'mod+shift+k', '/', 'f5'. Mod is Command on a Mac and Control elsewhere. An empty text means no shortcut." },
        { name: 'onValueChange', type: '(shortcut: string) => void', text: 'The recorded keys in the same notation, always in one order, so two equal shortcuts are two equal texts.' },
        { name: 'keyNames', type: 'Partial<Record<string, string>>', text: "Names of the caps in another language, such as { ctrl: 'Strg' }." },
        { name: 'variant', type: "'field' | 'inline'", default: "'field'", text: 'A field, or keys alone for the end of a row.' },
        { name: 'caps', type: "'apart' | 'joined'", default: "'apart'", text: 'A cap for every key, or one cap for the whole shortcut.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height, caps and the cross together.' },
        { name: 'name, required, disabled', type: 'string, boolean, boolean', text: 'As in every field of a form.' },
        { name: 'aria-label', type: 'string', text: 'Name of the action. Not needed next to a FieldLabel.' },
      ],
    },
    {
      name: 'useShortcut(shortcut, onPress)',
      text: 'Runs a function when the keys are pressed anywhere on the page. A plain letter waits while you write in a text field. An empty text listens to nothing.',
      props: [],
    },
    {
      name: 'useShortcutCaps(shortcut, keyNames?)',
      text: 'The names of the caps on this computer, as a list for Kbd: Ctrl, Shift, K here and ⇧, ⌘, K on a Mac.',
      props: [],
    },
  ],
  keys: [
    ['Enter, Space', 'Starts recording. A click does the same.'],
    ['Control, Alt, Shift, Command', 'While recording, appear as long as they are held.'],
    ['Any other key', 'Ends the recording and is saved together with the held ones.'],
    ['Escape', 'Ends the recording and leaves the old keys.'],
    ['Backspace, Delete', 'Clears the shortcut, also without recording.'],
    ['Tab', 'Leaves the field. Keys that are not finished are forgotten.'],
  ],
  pillars: [
    'Size: the height of Input. The caps are lower by the same rim above, below and at the side.',
    'Shape: the first cap and the cross share their center with the round ends of the field.',
    'State: while it records, the field has the quiet ring of a focused field and a dot that pulses in the place of the cross.',
    'Motion: a new cap grows in from nine tenths. The caps after it move in one frame.',
  ],
}

# Command

A palette of commands: a search field over one list, in a window opened with a shortcut or as a part of the page. Built on Base UI `Autocomplete` (inline, in a `Dialog` for the window). Import: `@mattymroz/tessera/command`.

## Parts

| Part               | Notes                                                                                                                        |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `Command`          | the palette as a part of the page; it fills the width of the element around it                                               |
| `CommandDialog`    | the same palette in a modal window; also takes `open` and `onOpenChange` (both required) and closes before it runs a command |
| `CommandHint`      | one key hint for the `hints` prop: `keys: readonly string[]` and a word                                                      |
| `useCommandHotkey` | `(hotkey: string, onPress: () => void)`: calls `onPress` for a shortcut pressed anywhere in the document                     |

The palette has no shortcut of its own. `useCommandHotkey('Mod+K', …)` is the behaviour to hook up, in the component that holds `open`. `Mod` is Command on Apple and Control elsewhere; `Ctrl`, `Meta`, `Alt` and `Shift` are themselves. The key is found by its letter and by its place on the keyboard, so it works with a Cyrillic layout too. A press that something else has already handled (`defaultPrevented`) is left alone.

## Props of `Command` and `CommandDialog`

| Prop            | Type                                        | Default                              | Notes                                                                                                                                                     |
| --------------- | ------------------------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-label`    | `string`                                    | required                             | names the field, the list and the window                                                                                                                  |
| `groups`        | `readonly CommandGroup[]`                   | required                             | `{ label?, options }`; a group without a `label` has no heading                                                                                           |
| `placeholder`   | `string`                                    | required                             | text of the empty field                                                                                                                                   |
| `empty`         | `ReactNode`                                 | required                             | shown in the middle of the list when nothing matches, and announced                                                                                       |
| `loading`       | `string`                                    | —                                    | its text names the spinner that takes the place of the magnifier, and stands in for `empty` while there is nothing to show; the old results stay in place |
| `recent`        | `{ label: string; ids: readonly string[] }` | —                                    | the options with these ids, first, under their own heading, while the field is empty; they leave their groups, so no command is listed twice              |
| `hints`         | `ReactNode`                                 | —                                    | `CommandHint`s at the bottom; hidden on a device without a hovering pointer                                                                               |
| `status`        | `(found: number) => string`                 | —                                    | the number of results as a text, at the end of the bottom row; announced politely                                                                         |
| `rows`          | `number`                                    | up to 8                              | height of the list in rows, plus half a row that shows there is more; without it a list shorter than 8 rows takes only what it needs                      |
| `variant`       | `'tiles' \| 'plain'`                        | `'tiles'`                            | the list as a tile on a sunken frame, or one surface divided by a line                                                                                    |
| `size`          | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`      | inherited, `'xl'` in the window      | sets `data-size`                                                                                                                                          |
| `search`        | `(groups, query) => groups`                 | words of the query, best match first | another way to search; pass `(groups) => groups` when a server does it                                                                                    |
| `onQueryChange` | `(query: string) => void`                   | —                                    | the text changed, also when it was cleared by a step back                                                                                                 |
| `onSelect`      | `(option: CommandOption) => void`           | —                                    | any command ran, after its own `onSelect`; a place to remember recent ones                                                                                |

`CommandOption`: `id` (unique) and `label`, and optionally `words` (more words to find it by), `icon`, `hint` (a text at the end), `keys` (its shortcut, drawn as `Kbd`; it only shows it), `disabled`, `page` and `onSelect`. `CommandPage`, the page behind an option: `title`, `back` (names the button that leaves it), `placeholder` and `groups`; its options may have pages too.

## Search

Every word of the query has to match. A name that starts with it comes first, then a word that starts with it, then any place in the name, then `words` and the name of the group. Case, accents and the Polish `ł` do not matter. Options are ordered inside their group and groups by their best option, so headings stay true.

## Rendered attributes

- `<div data-component="command" data-recipe="command" data-variant data-level="raised|modal" data-size>` with `data-slot="search"` (magnifier, spinner or the back button, and `data-slot="input"`), `data-slot="tile"` › `data-slot="view"` (the `listbox`, which is also the element that scrolls) and `data-slot="foot"`.
- Rows are the `row` recipe in the order icon, name, hint, keys, arrow; headings are its `group-label`. A long hint gives way before the name: at most 24 characters, less in a narrow list.
- Window: the backdrop with `data-command="scrim"`, the viewport with `data-command="stage"`, the popup with `data-command="window"`, 68 characters wide and a little above the middle.
- While the highlight moves by keys the root has `data-keys` and the rows let the pointer through, so a list that scrolls under a resting pointer does not steal the highlight; the first real move of the pointer gives it back.

## Behaviour

- One option is always highlighted, from the keyboard or from the pointer, by the one pill of the library, which slides between rows without stretching. When a key moves the highlight past the edge, the list slides under a pill that stands still (`command-drive.ts`: a `translate` with the spring of the pill), so nothing jumps.
- The height never changes while people type.
- Choosing an option with a `page` opens its list in the same place, clears the field and shows the title of the page before it. Backspace in the empty field, Escape or the button goes back.
- Escape takes one step at a time: it clears the field, then leaves the page, then closes the window. In a palette on the page the last step does nothing.
- The focus stays in the field; the window gives it back to where it was. The window opens and closes in 50 ms, because it answers a key.

## Example

```tsx
import { CommandDialog, useCommandHotkey, type CommandGroup } from '@mattymroz/tessera/command'

const groups: CommandGroup[] = [
  {
    label: 'Page',
    options: [
      { id: 'clean', label: 'Clean the page', icon: <Eraser />, keys: ['C'], onSelect: clean },
      { id: 'open', label: 'Open a chapter', page: { title: 'Open a chapter', back: 'Back to all commands', placeholder: 'Name or number', groups: chapters } },
    ],
  },
]

export function Commands() {
  const [open, setOpen] = useState(false)
  useCommandHotkey('Mod+K', () => setOpen((shown) => !shown))
  return <CommandDialog open={open} onOpenChange={setOpen} aria-label="Commands" placeholder="Search for a command" empty="Nothing has this name" groups={groups} />
}
```

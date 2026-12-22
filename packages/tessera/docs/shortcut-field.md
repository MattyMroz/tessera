# Shortcut field

A field that is filled by pressing the keys. It is a button in the box of `Input`, so it has the same height, focus and error, and a `Field` names it. Import: `@mattymroz/tessera/shortcut-field`.

## Props

| Prop                    | Type                                                       | Default   | Notes                                                                                                 |
| ----------------------- | ---------------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------- |
| `placeholder`           | `string`                                                   | required  | stands in the place of an empty shortcut                                                              |
| `recordingLabel`        | `string`                                                   | required  | stands there while the field waits for the keys; a screen reader hears it when the recording starts   |
| `clearLabel`            | `string`                                                   | required  | names the cross; not allowed with `variant="inline"`, which has no cross                              |
| `value`, `defaultValue` | `string`                                                   | `''`      | controlled or starting keys in the notation below; an empty text is no shortcut                       |
| `onValueChange`         | `(shortcut: string) => void`                               | —         | the recorded keys, or an empty text after clearing; only when they are different from the old ones    |
| `keyNames`              | `Partial<Record<string, string>>`                          | —         | names of the caps in another language: `{ ctrl: 'Strg', space: 'Leertaste' }`                         |
| `variant`               | `'field' \| 'inline'` (the list `SHORTCUT_FIELD_VARIANTS`) | `'field'` | `inline`: the keys alone, for the end of a row; the plate shows under the pointer and while recording |
| `caps`                  | `'apart' \| 'joined'` (the list `SHORTCUT_FIELD_CAPS`)     | `'apart'` | a cap for every key, or one cap for all of them                                                       |
| `size`                  | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                     | inherited | sets `data-size`; the caps and the cross follow it                                                    |

It also takes `id`, `name`, `required`, `disabled`, `aria-label`, `aria-labelledby`, `aria-describedby` and `aria-invalid`. Outside of a `Field` it needs `aria-label`. ShortcutField takes no `className`, `style` or `render`.

`useShortcut(shortcut, onPress)` runs a function when the keys are pressed anywhere on the page. `useShortcutCaps(shortcut, keyNames?)` gives the names of the caps as a list for `Kbd`.

## Notation

`'mod+shift+k'`: the modifiers first, one key at the end. `mod` is Command on a Mac and Control elsewhere, so a saved shortcut works on every computer; `ctrl`, `alt`, `shift` and `meta` name one key exactly. The field always writes the modifiers in the same order, so the app finds a conflict by comparing two texts.

- A letter is kept by what is printed on the key (`event.key`): `mod+z` is the key with a Z on a German and on a French keyboard too, as in every other program.
- A key that writes something else than a Latin letter is kept by its place (`event.code`). AltGr with A writes ą on a Polish keyboard and is kept as `mod+alt+a`; Control with ф on a Russian one as `mod+a`.
- A digit or a sign under Shift is kept by its place, because Shift changes what the key writes: `shift+1`, not `!`.
- The number pad is separate: `numpad8`, `numpadadd`. Other keys have the names of the standard in small letters: `space`, `enter`, `arrowup`, `pagedown`, `f5`. The plus sign is `plus`.

The same function reads the keys while recording and while listening, so what was recorded is what will be heard.

## Rendered attributes

`<div data-component="shortcut-field" data-recipe="shortcut-field" data-variant data-size>` with `<div data-slot="field" data-recipe="control" data-recording>` inside. There, in this order: `<button data-slot="input" aria-pressed>` with the caps (`Kbd` with `data-slot="cap"`) or the text (`data-slot="prompt"`), the keys in words for a screen reader, a polite `role="status"`, a hidden `<input data-slot="proxy">` with the value for a form, and the end slot with the dot (`data-slot="pulse"`) and the cross (`data-slot="clear"`).

## Behaviour

- A click, Enter or Space starts the recording, and so does a click on the label. Held modifiers appear one by one. The first other key ends the recording.
- While recording, no key reaches the page, so Control+S is saved here and does not save the page.
- Escape leaves the old shortcut, a second click and leaving the field do the same. Backspace and Delete clear it, also without recording. Tab goes on to the next element.
- Escape, Backspace, Delete and Tab can be recorded only with a modifier.
- The browser keeps some shortcuts for itself: Control+W, Control+T and Control+N never reach a page, and neither do most shortcuts with the Windows key. In the window of a desktop app they do.
- The button is named by its label and by the keys in words: "Save, Control Shift S".
- `useShortcut` leaves a plain key, such as `f`, to the text while someone writes in a field. It does nothing when something else on the page has already handled the key, when the key is held down or when AltGr writes a letter.
- The field does not know the other shortcuts of the app. Compare the texts and set `invalid` on the `Field` with a `FieldError`.
- Without a keyboard there is nothing to record: on a phone the field only shows and clears a shortcut.
- A new cap grows in from nine tenths in the time of a choice. The row of caps moves in one frame.

## Overflow

Caps that do not fit go to a second line and the field grows with them; the cross stays in the middle. One cap that is wider than the field ends with an ellipsis, and so does a long placeholder. The field is never narrower than a short button.

## Example

```tsx
import { ShortcutField, useShortcut } from '@mattymroz/tessera/shortcut-field'

const [shortcut, setShortcut] = useState('mod+shift+s')
useShortcut(shortcut, save)

<Field invalid={taken}>
  <FieldLabel>Save</FieldLabel>
  <ShortcutField placeholder="No shortcut" recordingLabel="Press the keys" clearLabel="Clear the shortcut" value={shortcut} onValueChange={setShortcut} />
  <FieldError match={taken}>Also used by Search</FieldError>
</Field>
```

# Search field

One line that filters or finds. It is `Input` with the parts every search needs: a cross, Escape, a shortcut and a sign of waiting. Import: `@mattymroz/tessera/search-field`.

## Props

| Prop                    | Type                                                               | Default   | Notes                                                                                                                                                                   |
| ----------------------- | ------------------------------------------------------------------ | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `clearLabel`            | `string`                                                           | required  | names the cross that clears the text                                                                                                                                    |
| `value`, `defaultValue` | `string`                                                           | `''`      | controlled or starting text                                                                                                                                             |
| `onValueChange`         | `(value: string) => void`                                          | —         | the text after every change, also after clearing                                                                                                                        |
| `onSearch`              | `(value: string) => void`                                          | —         | the text when Enter or the button asks for results, and an empty text when the field is cleared                                                                         |
| `shortcut`              | `string`                                                           | —         | moves the focus to the field from anywhere on the page and shows itself at the end: `'/'`, `'mod+k'`, `'ctrl+shift+f'`; `mod` is Command on a Mac and Control elsewhere |
| `loading`               | `string`                                                           | —         | what the app waits for, read to a screen reader; a spinner stands in the place of the magnifier while it is set                                                         |
| `variant`               | `'field' \| 'button' \| 'icon'` (the list `SEARCH_FIELD_VARIANTS`) | `'field'` | `field`: the magnifier in front; `button`: a button at the end starts the search; `icon`: a circle with the magnifier that opens into the field                         |
| `searchLabel`           | `string`                                                           | —         | names the button of `variant="button"`; required there and not allowed elsewhere                                                                                        |
| `size`                  | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                             | inherited | sets `data-size`; the cross, the shortcut and the button follow it                                                                                                      |

Every other prop of `Input` reaches the `<input>`: `name`, `placeholder`, `disabled`, `readOnly`, `autoComplete` (off by default), `aria-label`, `ref`. The type is always `search`. SearchField takes no `className`, `style` or `render`.

## Rendered attributes

`field` and `button` render the `control` of `Input` and nothing around it, so the field also joins a `ButtonGroup`. The `<input type="search">` carries `data-search-field="input"`. The end slot holds, in this order, the shortcut (`Kbd` with `data-search-field="keys"`), the cross (`<button data-slot="clear" data-search-field="button" tabindex="-1">`) and the button that searches (`data-slot="submit"`). `icon` adds `<div data-component="search-field" data-recipe="search-field">` around the control and a `data-search-field="lens"` at the end.

`aria-keyshortcuts` names the shortcut in the standard way, such as `Control+K`.

## Behaviour

- Nothing moves when the state changes. The shortcut and the cross share one place at the end: the shortcut fades when the field takes the focus and the cross comes with the first letter. The place of the shortcut stays reserved, so the field keeps its width.
- The cross and Escape clear the text and leave the focus in the field. Control+Z brings the cleared text back.
- Escape on an empty field does nothing here and goes on to the popover or the dialog around it, so the first press clears and the second one closes.
- A shortcut without Control, Alt or Command, such as `/`, is left alone while someone types in another field. A shortcut that is already handled by the page is not handled twice. The shortcut is hidden where there is no pointer that hovers, because there is no keyboard either.
- `variant="button"` waits for Enter or the button. The button is pale until there is something to search for and turns into a spinner while `loading` is set. It is a submit button, so in a `<form>` it also sends the form.
- `variant="icon"` opens in one frame when it takes the focus, by a click or by Tab, and closes when it loses the focus without a text. It grows towards the start of the line and the magnifier does not move, so put it at the end of a bar, in a box with the width of the open field.
- The cross stays out of the Tab order: Escape does the same from the keyboard. A screen reader can still reach it.
- Whether the field is empty is read by the browser (`:placeholder-shown`), not by a script, so a form reset and a text filled in by the browser work too.

## Overflow

A long text and a long placeholder end with an ellipsis before the cross. The field is never wider than its parent. The shortcut does not shrink: a field narrower than 120 px has room for two keys at most, and a longer shortcut there is better left out.

## Example

```tsx
import { SearchField } from '@mattymroz/tessera/search-field'

<SearchField aria-label="Find a page" placeholder="Find a page" clearLabel="Clear the search" shortcut="mod+k" value={query} onValueChange={setQuery} />
<SearchField variant="button" aria-label="Search the archive" clearLabel="Clear" searchLabel="Search" onSearch={ask} loading={busy ? 'Searching the archive' : undefined} />
```

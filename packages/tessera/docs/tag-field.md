# Tag field

A field that holds several short values as tags: picked from a list, typed freely, or both. Built on Base UI `Combobox` with `multiple` and its chips; the list is the one of [Combobox](combobox.md). Import: `@mattymroz/tessera/tag-field`.

## Props

| Prop                                       | Type                                                                 | Default        | Notes                                                                                                                        |
| ------------------------------------------ | -------------------------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `removeLabel`                              | `(tag: string) => string`                                            | required       | names the cross of a tag, for example `Remove Drama`; gets the label                                                         |
| `changeLabel`                              | `(tags: string, news: 'added' \| 'removed' \| 'repeated') => string` | required       | spoken by a screen reader after a change, for example `Winter added`; `repeated` is a tag that was already there             |
| `options`                                  | `readonly { value: string; label: string }[]`                        | —              | the list; without it every typed text becomes a tag                                                                          |
| `empty`                                    | `ReactNode`                                                          | with `options` | shown in the list when nothing matches                                                                                       |
| `addLabel`                                 | `(text: string) => string`                                           | —              | only with `options`: a text outside the list may become a tag too; names the row that adds it, for example `Add “win”`       |
| `value`                                    | `readonly string[]`                                                  | —              | controlled tags: the `value` of an option, or the text itself                                                                |
| `defaultValue`                             | `readonly string[]`                                                  | `[]`           | starting tags                                                                                                                |
| `onValueChange`                            | `(tags: string[]) => void`                                           | —              | a tag was added or removed                                                                                                   |
| `variant`                                  | `'inside' \| 'line' \| 'below'`                                      | `'inside'`     | tags in the field, on as many lines as they need; on one line with `+3` for the rest; or under a field that keeps its height |
| `start`                                    | `ReactNode`                                                          | —              | an icon before the first tag                                                                                                 |
| `size`                                     | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                               | inherited      | sets `data-size`; one line of tags is exactly as tall as an `Input`                                                          |
| `name`, `disabled`, `readOnly`, `required` | of the Base UI root                                                  | —              | with a `name` every tag is one hidden input of the form                                                                      |

Every other prop of the text input reaches it: `placeholder`, `id`, `aria-label`, `aria-invalid`, `onBlur`, `ref`. In a `Field` the label, the description and the error connect by themselves.

## Tags

- **From a list.** Typing filters, Enter or a click picks the highlighted option, picked options have a check and picking one again takes it out. A typed or pasted comma picks the options with exactly these names; names that are not on the list stay in the field.
- **Free text.** Enter, a comma, a semicolon or leaving the field turns the text into a tag.
- **Pasting** a text with commas, semicolons, tabs or new lines makes one tag of each part, so a column copied from a sheet works too.
- **A tag that is already there** (case aside) is not added; the old one flashes instead.

## Overflow

A tag is at most 24 characters wide and never wider than the field; its name ends with an ellipsis and shows in full as a `title`. In `line` the first tag shrinks when it alone does not fit, and the tooltip of `+3` names the hidden ones.

## Rendered attributes

- `<div data-component="tag-field" data-recipe="tag-field" data-variant data-size>` with the field `data-slot="field" data-recipe="control" data-variant="field" data-focus="outer"`, so the fill, the hover, the focus and the error are those of `Input`.
- Tags: `data-slot="tag" data-tag="<value>"` with `data-slot="label"` and `data-slot="remove"`, a ghost `Button`. A tag is the height of the field minus the `wrap` gap on both sides, so its round end is concentric with the field, and the lines and the tags are the same gap apart. Hidden tags of `line` have `data-overflow`.
- In a field without `options` the input is a plain `textbox`, not a `combobox`.

## Behaviour

- Backspace in the empty field removes the last tag; a held Backspace that has just erased the text stops there. Arrow Left walks from the start of the text to the tags; there Backspace or Delete removes one and any letter goes back to the text. The chosen tag is black.
- Escape closes the list and never clears the tags.
- A new tag grows from 0.9 and fades in over `--ts-motion-duration-choice`; the others take their new places in one frame. The flash of a repeated tag is `opacity` alone, 3 × `--ts-motion-duration-hover-out`.
- `line` measures the tags and the field only when one of them changes its size (`tag-field-drive.ts`).

## Example

```tsx
import { TagField, type TagNews } from '@mattymroz/tessera/tag-field'

const remove = (tag: string) => `Remove ${tag}`
const changed = (tags: string, news: TagNews) => `${tags} ${news === 'repeated' ? 'is already there' : news}`

<Field>
  <FieldLabel>Genres</FieldLabel>
  <TagField options={genres} empty="No such genre" placeholder="Add a genre" removeLabel={remove} changeLabel={changed} value={picked} onValueChange={setPicked} />
</Field>

<TagField aria-label="Labels" placeholder="A label" removeLabel={remove} changeLabel={changed} />
```

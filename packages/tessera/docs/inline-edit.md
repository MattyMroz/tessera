# Inline edit

Text that is a field all the time and only looks like text. The same `<input>` (a `<textarea>` for many lines) is shown while reading and while writing, so the letters cannot move when the editing starts. It is `Field.Control` of Base UI, so a `Field` names it and marks it invalid. Import: `@mattymroz/tessera/inline-edit`.

## Props

| Prop                         | Type                                                     | Default   | Notes                                                                                                                             |
| ---------------------------- | -------------------------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `placeholder`                | `string`                                                 | required  | stands in the place of an empty text; without it an empty element would be invisible                                              |
| `value`, `defaultValue`      | `string`                                                 | `''`      | controlled or starting text                                                                                                       |
| `onValueChange`              | `(value: string) => void`                                | —         | once, when a changed text is saved; the spaces at both ends are cut off, and without `multiline` pasted line breaks become spaces |
| `required`                   | `boolean`                                                | `false`   | saving an empty text brings back the old one                                                                                      |
| `multiline`                  | `boolean`                                                | `false`   | wraps the text and allows line breaks; the element takes the whole width of its place                                             |
| `align`                      | `'start' \| 'end'`                                       | `'start'` | `end` for a value at the end of a row: it grows towards the start                                                                 |
| `trigger`                    | `'click' \| 'double-click'`                              | `'click'` | `double-click` leaves the single click to the row around the text                                                                 |
| `editing`, `onEditingChange` | `boolean`, `(editing: boolean) => void`                  | —         | only with `double-click`: starts the editing from a menu or a key, and tells when it starts and ends                              |
| `fileName`                   | `boolean`                                                | `false`   | selects the name without its extension when the editing starts                                                                    |
| `variant`                    | `'plain' \| 'buttons'` (the list `INLINE_EDIT_VARIANTS`) | `'plain'` | `buttons` adds a pencil after the text, and a check with a cross while editing                                                    |
| `labels`                     | `{ edit: string; save: string; cancel: string }`         | —         | names of the three buttons; required with `buttons`, not allowed without them                                                     |
| `size`                       | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                   | `'sm'`    | only with `buttons`: their size                                                                                                   |

Every other `<input>` prop reaches the input, also `name`, `disabled`, `readOnly`, `maxLength`, `ref` and `aria-label`, which names the field and is needed outside of a `Field`. InlineEdit takes no `className`, `style` or `render`.

It has no size of its own on purpose. The font, the size, the weight and the color come from the element around it: a `Heading` for a title, a `Text` or a table cell for the rest.

## Rendered attributes

`<span data-component="inline-edit" data-recipe="inline-edit" data-variant data-lines="one|many" data-align data-waits>` with `<span data-slot="field" data-recipe="control" data-variant="inline" data-focus="outer">` around the input. `data-waits` is set while a double click is awaited; the input is then `inert`, and a `data-slot="spoken"` carries the text for a screen reader and for the name of the row. One line has a hidden `data-slot="room"` with the same text, which gives the input its width. The buttons stand in `data-slot="tools"`.

## Behaviour

- One click puts the caret where the pointer is; Tab selects the whole text.
- Enter and leaving the field save. Escape brings back the old text and does not reach a dialog around the field. Enter that ends a word in an input method does not save.
- With `multiline`, Shift with Enter starts a new line.
- After Enter or Escape a double-clicked text gives the focus back to the element that had it, for example the row.
- The plate reaches 6 px to the sides and 3 px up and down outside of the text (at size `lg`), so the text stays in its column and the plate appears around it. It appears in one frame and fades out in `--ts-motion-duration-hover-out`.
- The width follows the text while it is written, in one frame, and stops at the width of the place.
- The buttons keep their room, so nothing after them moves. They do not take the focus from the text when they are clicked, and a second click of a double click on the pencil does not save.
- A text with `readOnly` looks and stays like plain text.
- Saving to a server: change `value` at once, and put the old text back with a toast when it fails.

## Overflow

One line ends with an ellipsis at the width of its place; while it is edited it scrolls. It never makes a flex row, a grid or a table wider than its place. Many lines wrap, a long word breaks.

## Example

```tsx
import { Heading } from '@mattymroz/tessera/heading'
import { InlineEdit } from '@mattymroz/tessera/inline-edit'

<Heading level={1} variant="screen-title">
  <InlineEdit aria-label="Title" placeholder="A title" required value={title} onValueChange={setTitle} />
</Heading>

<InlineEdit
  trigger="double-click"
  fileName
  required
  aria-label="File name"
  placeholder="A name"
  value={file.name}
  onValueChange={rename}
  editing={renamed === file.id}
  onEditingChange={(editing) => setRenamed(editing ? file.id : null)}
/>
```

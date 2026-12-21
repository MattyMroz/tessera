# Textarea

Native `<textarea>` inside a `field` control, wired to `Field` through Base UI `Field.Control`. Import: `@mattymroz/tessera/textarea`.

## Props

| Prop          | Type                                       | Default       | Notes                                                                                                     |
| ------------- | ------------------------------------------ | ------------- | --------------------------------------------------------------------------------------------------------- |
| `size`        | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`     | inherited     | sets `data-size` on the control                                                                           |
| `maxRows`     | `number`                                   | —             | the field grows up to this many lines, then scrolls; the handle stops there too; without it, no limit     |
| `resizable`   | `boolean`                                  | `false`       | a handle in the bottom corner that changes the height                                                     |
| `resizeLabel` | `string`                                   | —             | text of the tooltip on the handle and its name for a screen reader; required with `resizable`             |
| `limit`       | `number`                                   | —             | a counter under the field; past the limit the textarea is invalid, but nothing is cut                     |
| `formatCount` | `(count: number, limit: number) => string` | `'123 / 150'` | the text of the counter; the library writes numbers only, words come from the language of the application |

Every other `<textarea>` prop reaches the `<textarea>`. `value`, `defaultValue`, `disabled`, `id` and `name` go through `Field.Control`, so a `Field` labels, describes, validates and disables the textarea. No `className` or `style`.

## Rendered attributes

```html
<div data-component="textarea" data-control="field">
  <div data-slot="control" data-recipe="control" data-variant="field" data-focus="outer" data-size?>
    <textarea data-slot="input" data-max-rows? data-resized? style="--ts-i-value: maxRows; --ts-i-block-size?: height" />
    <span data-slot="handle" role="separator" tabindex="0" aria-label="resizeLabel" aria-valuenow="lines" data-dragging?><svg /></span>?
  </div>
  <span data-slot="count" data-recipe="text" data-variant="description | error" data-tone?="warning" data-numeric>123 / 150</span>?
</div>
```

`data-max-rows` is present only with `maxRows`; the limit rule reads `--ts-i-value` only under it, because the registered value starts at 0. `data-resized` does the same for `--ts-i-block-size`, the height set by hand. The outer element puts the counter under the control; `data-control="field"` makes it as wide as a field, so the textarea takes the free width of a flex row like an input. In a `Field` a textarea with a counter gives up that box (`display: contents`), so the counter stands in the row of the error.

## Behaviour

- Grows with its text (`field-sizing: content`) from three lines; a change of height happens in one frame, never in motion. `resize: none`.
- With `maxRows` the text area stops at that many lines of `--ts-size-leading` and scrolls with a thin scrollbar.
- The wrapper is a block-level field: it takes the width of its container and does not widen while you type.
- The vertical padding puts the capitals of the first line as far from the top as the text is from the side: `--ts-shape-control-side` minus the stroke and minus `--ts-size-cap-pad` (half the leading above the capitals).
- A long word without spaces breaks anywhere.
- Focus, invalid border, read-only and disabled behave as in [Input](input.md); a press on the wrapper padding focuses the text area.
- `spellCheck` is off unless you pass it.

### Handle

- A pull (`textarea-resize.ts`) changes the height once per move, in the same frame, and the bottom edge of the text stays under the pointer. A field that grows from its middle, for example in a centred dialog, moves its edge by half of the added height, so every move reads how far the edge went last time and asks for the height that brings it to the pointer. Where the edge cannot move at all, the height grows as much as the pointer moves.
- The height stays between three lines and `maxRows`. A height set by hand no longer follows the text; a double click on the handle, or Enter or Space on it, gives the height back to the text.
- On the handle the arrows go to the next or previous whole line, Home to three lines and End to `maxRows`, if it is set. For a screen reader it is a `separator` with the number of lines as its value.
- A press on the handle leaves the focus where it was, so a pull does not take it from the text. A disabled field hides the handle, a read-only one keeps it.
- The handle carries a [Tooltip](tooltip.md) with `resizeLabel`, below it, so the text of the field stays in sight. It is the only place that tells about the double click. A press closes it, and it does not come back during a pull.

### Counter

- It counts like `maxLength` of a textarea: UTF-16 units, a new line is one and an emoji is two or more. It works with `value` and with `defaultValue`.
- From nine tenths of the limit it takes the warning color. Past the limit the textarea gets `aria-invalid`, so the border and the counter turn red; what to say about it is up to `FieldError`.
- In a `Field` the error and the counter share one row, the error at the start and the counter at the end. Without a `Field` the counter stands under the control.
- `aria-describedby` of the textarea points at the counter next to the description and the error. It is not a live region, because a number read after every letter drowns the text.

## Edges

- A `Field` with a textarea always lays out in one column: the field grows by its text, so it never sits in the narrow right column. Only the row under the textarea has a second column, for the counter.
- A reset of a native form does not tell React about the new text, so the counter of a textarea without `value` keeps its number until the next letter.
- Overflow: the text wraps and breaks a long word anywhere, the wrapper takes the width of its parent, and only a text area with `maxRows` or with a height set by hand scrolls (vertically).
- Safari before 26.2 has no `field-sizing`; Tessera does not support it (O7).

## Example

```tsx
import { Field, FieldDescription, FieldLabel } from '@mattymroz/tessera/field'
import { Textarea } from '@mattymroz/tessera/textarea'

<Field>
  <FieldLabel>Translator notes</FieldLabel>
  <FieldDescription>Sent with every page of the chapter.</FieldDescription>
  <Textarea maxRows={12} resizable resizeLabel="Drag to resize, double-click to fit" limit={500} />
</Field>
```

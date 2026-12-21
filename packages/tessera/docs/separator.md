# Separator

A hairline between two groups: a `div` with `role="separator"` from Base UI, drawn by the `separator` recipe. Import: `@mattymroz/tessera/separator`.

## Props

| Prop          | Type                         | Default        | Notes                                                                                 |
| ------------- | ---------------------------- | -------------- | ------------------------------------------------------------------------------------- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | the direction of the line                                                             |
| `children`    | `ReactNode`                  | —              | a short text in the middle of a horizontal line; it becomes the name of the separator |

Every other `<div>` prop reaches the element. Separator takes no `className`, `style` or `render`.

## Rendered attributes

`<div role="separator" aria-orientation aria-labelledby data-orientation data-component="separator" data-recipe="separator">`; the text in `<span data-slot="label">` with the `text` recipe (`description`). One DOM node without a text.

## Behaviour

- The line is a border of `--ts-shape-stroke`: 1 px, or 2 px when the system asks for more contrast. A border keeps its color in forced colors, a background would lose it.
- A horizontal line takes the whole width, also in a column that centers its items.
- A vertical line is as tall as a row that stretches its items, and half as tall as a button in a row that centers them.
- With a text the line runs through the middle of the capital letters.
- Menu and Select have their own separators (`MenuSeparator`, `SelectSeparator`).

## Overflow

A long text wraps and stays centered; a piece of the line of at least `--ts-space-card` stays on both sides.

## Example

```tsx
import { Separator } from '@mattymroz/tessera/separator'

<Separator />
<Separator>or</Separator>
<Separator orientation="vertical" />
```

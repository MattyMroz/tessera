# Description list

Names and values of one thing, in two columns that fit any width. Import: `@mattymroz/tessera/description-list`.

## Props

- `DescriptionList` takes every native `<dl>` prop except `className` and `style`, and `layout`: `'columns'` (default), `'ends'` for a bill, `'stacked'` for a few short facts in one line.
- `DescriptionItem` takes every native `<div>` prop except `className` and `style`, and `label` (`ReactNode`, required), the name. Its children are the value.

## Rendered attributes

`<dl data-component="description-list" data-recipe="description-list" data-variant>` with `<div data-slot="pair">` around `<dt data-slot="label">` and `<dd data-slot="value">`, so a screen reader hears a name with its value.

## Behaviour

- In `columns` every name starts in one line and the column is as wide as the longest name. A long name wraps before it pushes the values out.
- A value can be a text, a [Link](link.md) or a [Status dot](status-dot.md); it stands on the line of its name.

## Overflow

A long value goes on in the next line under itself, and a long address breaks inside its column.

## Example

```tsx
import { DescriptionItem, DescriptionList } from '@mattymroz/tessera/description-list'

<DescriptionList>
  <DescriptionItem label="Pages">38</DescriptionItem>
  <DescriptionItem label="Translator">Ada Lovelace</DescriptionItem>
</DescriptionList>
```

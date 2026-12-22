# Sortable list

A list whose order is changed by hand: with the mouse, a finger or the keyboard. The row that is held follows the pointer, the others make room, and the order changes once, when the row is put down. Import: `@mattymroz/tessera/sortable-list`.

## Props

| Prop            | Type                                                     | Default   | Notes                                                                                             |
| --------------- | -------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------- |
| `aria-label`    | `string`                                                 | required  | name of the list                                                                                  |
| `items`         | `readonly T[]`, where `T` has `id` and `name`            | required  | the rows in their order; `id` is unique                                                           |
| `onItemsChange` | `(items: T[]) => void`                                   | required  | the new order, once per move; keep it in state and give it back in `items`                        |
| `labels`        | `SortableLabels`                                         | required  | the texts of the handle and of the messages for a screen reader, see below                        |
| `children`      | `(item: T) => ReactNode`                                 | the name  | what stands in a row, usually an `Item`                                                           |
| `variant`       | `'tiles' \| 'plain'` (the list `SORTABLE_LIST_VARIANTS`) | `'tiles'` | rows as tiles of one block, or rows without a background and with a handle only under the pointer |
| `numbers`       | `boolean`                                                | `false`   | the number of the place beside every row; it belongs to the place, not to the row                 |
| `disabled`      | `boolean`                                                | `false`   | the handles do nothing                                                                            |
| `size`          | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                   | inherited | sets `data-size`                                                                                  |

`SortableLabels`: `handle(name)` names the handle, `hint` says how the keys work, and `lifted`, `moved`, `dropped` and `cancelled` take `(name, place, count)` and return the sentence that is read out.

SortableList takes no `className` or `style`.

## Rendered attributes

`<div data-component="sortable-list" data-recipe="sortable-list" data-variant data-size>` with `<ul data-slot="rows">`, a hidden `data-slot="hint"` and a hidden live line `data-slot="news"`. Every row is `<li data-slot="row" data-id>` with `data-slot="number"`, `data-slot="tile"`, `data-slot="grip"`, the `Button` with `data-slot="handle"` and `data-slot="content"`. While a row is held the list has `data-sorting="pointer"` or `"keys"` and the row has `data-lifted`.

## Behaviour

- Only the handle takes a row, so the text can be selected, a finger on the text still scrolls and buttons in a row work as usual.
- A neighbour makes room when the edge of the held row passes its middle. Rows may differ in height.
- The rows move by `translate` alone. The DOM changes once, after the row is put down, and `onItemsChange` is called only when the place is new.
- Near the edge of a scrolling place the list scrolls by itself, faster closer to the edge, and stops where the list ends.
- Any other change of `items` moves the rows to their new places too: a sort, a "Move to the top" in a menu, a reset. Rows that jump over others pass above them.
- Escape takes the row back to where it was, also while the mouse button is down. Leaving the handle with Tab puts the row down.
- The focus stays on the handle of the moved row.
- With reduced motion or `data-motion="off"` the rows change places at once.

## Keyboard

The handle is a button. Space or Enter lifts the row, the arrows move it by one place, Home and End send it to the first or the last place, Space or Enter puts it down, Escape takes it back.

## Example

```tsx
import { Item } from '@mattymroz/tessera/item'
import { SortableList, type SortableLabels } from '@mattymroz/tessera/sortable-list'

const LABELS: SortableLabels = {
  handle: (name) => `Move ${name}`,
  hint: 'Space lifts the row, the arrows move it, Space puts it down, Escape takes it back.',
  lifted: (name, place, count) => `${name} lifted, place ${place} of ${count}.`,
  moved: (name, place, count) => `${name}, place ${place} of ${count}.`,
  dropped: (name, place, count) => `${name} put down, place ${place} of ${count}.`,
  cancelled: (name, place) => `${name} is back in place ${place}.`,
}

<SortableList aria-label="Chapters" items={chapters} onItemsChange={setChapters} labels={LABELS}>
  {({ name, pages }) => <Item title={name} trail={pages} />}
</SortableList>
```

## When not to use

- Rows that are chosen, not moved: use `Listbox`.
- Rows with levels, moved between folders: use `Tree`.
- Settings or links in a fixed order: use `Item` in an `ItemGroup`.
- Two or three things: "Move up" and "Move down" in a `Menu` are enough.

# Chip group

Filters that are on or off on their own, side by side, and as many of them as fit in a line. Every chip is a native `<button aria-pressed>` of the `control` recipe, the looks are the variants of `Button`, the arrow keys come from `behavior/collection`. Import: `@mattymroz/tessera/chip-group`.

## Props

| Prop                     | Type                                                  | Default   | Notes                                                                                           |
| ------------------------ | ----------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------- |
| `aria-label`             | `string`                                              | required  | name of the group                                                                               |
| `options`                | `readonly ChipOption[]`                               | required  | the chips                                                                                       |
| `value`, `defaultValue`  | `readonly string[]`                                   | `[]`      | the chips that are on, controlled or uncontrolled                                               |
| `onValueChange`          | `(value: string[]) => void`                           | —         | the whole new choice, in the order in which the chips were turned on                            |
| `variant`                | `'solid' \| 'check'` (the list `CHIP_GROUP_VARIANTS`) | `'solid'` | a soft fill that turns solid, or an outline with a plus that turns into a check                 |
| `layout`                 | `'wrap' \| 'line'`                                    | `'wrap'`  | as many lines as needed, or one line that scrolls sideways                                      |
| `max`                    | `number`                                              | —         | how many chips stay in sight; the rest is behind a button at the end; only with `layout="wrap"` |
| `moreLabel`, `lessLabel` | `(hidden: number) => string`, `string`                | —         | text of that button, required with `max`                                                        |
| `size`                   | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                | inherited | sets `data-size`                                                                                |

`ChipOption`:

| Field      | Type        | Notes                                                                   |
| ---------- | ----------- | ----------------------------------------------------------------------- |
| `value`    | `string`    | unique in the group                                                     |
| `label`    | `ReactNode` | the name                                                                |
| `icon`     | `ReactNode` | before the name; with `variant="check"` it gives its place to the check |
| `trail`    | `ReactNode` | a count after the name, in figures of equal width                       |
| `disabled` | `boolean`   | dimmed; clicks and keys skip it, for a filter that would find nothing   |

ChipGroup takes no `className`, `style` or `children`.

## Rendered attributes

`<div data-component="chip-group" data-recipe="chip-group" data-layout data-size>` with `<div role="group" data-slot="chips">`, in a `ScrollArea` when the layout is a line. A chip is `<button data-slot="chip" data-recipe="control" data-variant aria-pressed data-hug>` with `data-slot="icon"` or `data-slot="sign"`, `data-slot="label"` and `data-slot="trail"`. The button at the end is `<button data-slot="more" aria-expanded>`.

## Behaviour

- A chip keeps its width when it is turned on or off. The solid one only changes its color; in the other one the plus, or the icon of the chip, and the check share one place that is always there.
- The group is one stop of the Tab key. The arrows go from chip to chip and around the end, Home and End to the first and the last, a letter to the next name that starts with it. Enter and Space turn the chip on or off.
- A chip that is on is never hidden, also beyond `max`. Turned off, it stays in sight until the group is folded again, so nothing moves under the pointer.
- One chip alone is never hidden: the button would take as much room as the chip.
- The group unfolds in one frame. Only the chevron and the check move, by `rotate`, `scale` and `opacity`.
- In a line the edges fade and the wheel moves the chips sideways, both from `ScrollArea`.

## Overflow

A chip is never wider than the group; a longer name ends with an ellipsis and is in the browser tooltip, the count stays whole.

## Example

```tsx
import { ChipGroup } from '@mattymroz/tessera/chip-group'

const GENRES = [
  { value: 'action', label: 'Action', trail: 24 },
  { value: 'drama', label: 'Drama', trail: 18 },
  { value: 'mystery', label: 'Mystery', trail: 7 },
]

<ChipGroup aria-label="Genres" options={GENRES} value={genres} onValueChange={setGenres} max={8} moreLabel={(hidden) => `${hidden} more`} lessLabel="Show less" />
```

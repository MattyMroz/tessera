# Bento

A grid of cards of different widths that counts its own columns from the room it has. When the number of columns changes, the cards travel to their new places. Import: `@mattymroz/tessera/bento`.

## Props

`Bento` takes every native `<div>` prop except `className` and `style`, and:

| Prop       | Type                                        | Default   | Notes                                                       |
| ---------- | ------------------------------------------- | --------- | ----------------------------------------------------------- |
| `columns`  | `2 \| 3 \| 4`                               | `4`       | the most columns; a narrow grid has fewer                   |
| `sliding`  | `'stretch' \| 'glide' \| 'bounce' \| 'off'` | inherited | how the cards travel; with `off` they change places at once |
| `children` | `ReactNode`                                 | required  | `BentoItem` elements                                        |

`BentoItem` takes every native `<div>` prop except `className` and `style`, and:

| Prop       | Type        | Default  | Notes                                        |
| ---------- | ----------- | -------- | -------------------------------------------- |
| `wide`     | `boolean`   | `false`  | two columns, as soon as the grid has two     |
| `tall`     | `boolean`   | `false`  | two rows                                     |
| `children` | `ReactNode` | required | one `Card`, or anything that fills its place |

## Rendered attributes

- `<div data-component="bento" data-recipe="bento" data-columns data-sliding>`.
- A place is `<div data-slot="tile" data-wide data-tall>`; its child is stretched to the whole place.

## Behaviour

- The number of columns comes from the width of the grid, not of the window: a column is at least `148px` wide, so a grid beside an open side panel has fewer columns than on the whole page.
- Below `400px` a wide card is as wide as the others.
- A row is at least `148px` high and grows with its content.
- A card that does not fit in the rest of a row goes to the next one, and a later, smaller card fills the gap (`grid-auto-flow: dense`). The order of the code, of the Tab key and of a screen reader stays the same, so do not put steps that follow each other in one grid.
- Twelve places fill every layout from one to four columns without a hole: a wide or a tall card counts as two places, a card that is both as four.
- When the number of columns changes, every card starts from the place it had and moves by `translate` alone, on the compositor. Its size changes at once, so the text is never squeezed. A card that is still on its way goes on from where it is, with its speed.
- With `data-motion="off"` or reduced motion the cards change places at once.

## Overflow

A long word breaks inside its card; a card never grows wider than its place.

## Example

```tsx
import { Bento, BentoItem } from '@mattymroz/tessera/bento'
import { Card, CardHeader } from '@mattymroz/tessera/card'

<Bento>
  <BentoItem>
    <Card><CardHeader level={3} title="148" description="Pages today" /></Card>
  </BentoItem>
  <BentoItem wide>
    <Card><CardHeader level={3} title="Winter, chapter 12" description="38 pages, ready to read" /></Card>
  </BentoItem>
</Bento>
```

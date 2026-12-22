# Item

A row for one thing: a picture, a title, a description, a mark and what can be done with it. Alone, in a list or in a card. Import: `@mattymroz/tessera/item`.

## Props

`ItemList` takes every native `<ul>` prop except `className` and `style`, and:

| Prop       | Type                                                 | Default   | Notes                                                                                                 |
| ---------- | ---------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------- |
| `variant`  | `'plain' \| 'tiles'` (the list `ITEM_LIST_VARIANTS`) | `'plain'` | rows without a background and one highlight that slides, or rows joined like the tiles of ButtonGroup |
| `size`     | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`               | inherited | sets `data-size`: the text, the picture and the controls inside                                       |
| `sliding`  | `'stretch' \| 'glide' \| 'bounce' \| 'off'`          | inherited | how the highlight travels; a plain list only                                                          |
| `children` | `ReactNode`                                          | required  | `Item` elements                                                                                       |

`Item`:

| Prop          | Type             | Default   | Notes                                                                                               |
| ------------- | ---------------- | --------- | --------------------------------------------------------------------------------------------------- |
| `title`       | `ReactNode`      | required  | one line, an ellipsis when it does not fit and the whole text in the browser tooltip                |
| `description` | `ReactNode`      | —         | gray text under the title; it wraps                                                                 |
| `icon`        | `ReactNode`      | —         | an icon in the line of the title                                                                    |
| `media`       | `ReactNode`      | —         | an `Avatar`, an image or a drawing in a square as tall as the title and one line of the description |
| `badge`       | `ReactNode`      | —         | a `Badge` after the title; it takes the size of the title line                                      |
| `trail`       | `ReactNode`      | —         | a date, a number or a state at the end                                                              |
| `actions`     | `ReactNode`      | —         | buttons, a menu or a switch at the end, over the click area of the row                              |
| `href`        | `string`         | —         | makes the row a link; `link` takes the link component of the router                                 |
| `onClick`     | event handler    | —         | without `href` it makes the row a button                                                            |
| `current`     | `boolean`        | `false`   | marks the row that is open (`aria-current="true"`); one row of a list                               |
| `disabled`    | `boolean`        | `false`   | dims a row that opens something and blocks it                                                       |
| `size`        | same as the list | inherited | for a row outside a list                                                                            |

`current` and `disabled` exist only on a row with `href` or `onClick`. Neither part takes `className` or `style`.

## Rendered attributes

- `<div data-component="item" data-recipe="item" data-slot="list" data-variant data-size data-sliding>` with the pills of a plain list and a `<ul data-slot="rows">`, which carries `data-join="y"` in tiles.
- A row is an `<li>` in a list and a `<div>` alone: `data-slot="row" data-variant="plain|tile|alone" data-target data-current data-disabled`, with `data-slot="icon"`, `media`, `body`, `text`, `title`, `badge`, `description`, `end`, `trail` and `actions`.
- The title of a row that opens something is the link or the button: `<a data-slot="target" aria-describedby>`. Its `::after` covers the row, so the whole row is the target and a button at the end is a sibling, never a button inside a link. It carries `data-press`, the mark of a part that draws its own press: `src/behavior/press.ts` sets `data-pressing` on it, and the recipe squeezes the row, not the link.

## Behaviour

- The highlight of a plain list slides between the rows that open something, rigidly, and stays on a row while the pointer is on one of its buttons. A list with a `current` row shows the stronger pill on it and the weaker one under the pointer, as `Nav` does.
- A list in which nothing opens has no highlight and no side padding, so its text stands in line with the text around it.
- Directly in a card, a popover or a dialog the highlight reaches 12 px (`--ts-space-card-small`) into the padding, so the text of the rows stays in line with the title of the card.
- A tile and a row alone draw their own background: it appears in one frame, fades out in `--ts-motion-duration-hover-out` and gives way when pressed. A row with a menu, a popover or a tooltip inside does not scale, because the popup is anchored to it.
- The picture, the text and the end of a row are centred on each other up to two lines of text; from the third line on they stand at the top.
- Tiles keep 2 px between them (`--ts-space-segment`); the corners at a joint are `--ts-shape-joint`, the outer ones those of a button.
- In forced colors a tile has an outline and the current row is `Highlight`.

## Overflow

The text never gets narrower than 12 characters: when the end does not fit beside it, the end moves under the text. A long trail and a long button end with an ellipsis; a long word in the description breaks.

## Example

```tsx
import { Avatar } from '@mattymroz/tessera/avatar'
import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Item, ItemList } from '@mattymroz/tessera/item'

<ItemList aria-label="People">
  <Item href="/people/ada" media={<Avatar size="xl" alt="">AL</Avatar>} title="Ada Lovelace" description="Translator" trail="8 pages" />
  <Item href="/people/alan" media={<Avatar size="xl" alt="">AT</Avatar>} title="Alan Turing" description="Letterer" badge={<Badge>New</Badge>} actions={<Button variant="soft">Write</Button>} />
</ItemList>
```

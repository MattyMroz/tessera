# Pagination

Moves through a long list page by page, with a raised plate that slides to the chosen page. The number of cells and their width stay the same on every page, so the arrows never leave the pointer. Import: `@mattymroz/tessera/pagination`.

## Props

| Prop            | Type                                        | Default   | Notes                                                                                                 |
| --------------- | ------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------- |
| `aria-label`    | `string`                                    | required  | name of the list the pages belong to                                                                  |
| `count`         | `number`                                    | required  | how many pages there are                                                                              |
| `page`          | `number`                                    | —         | controlled page, counted from 1 and kept inside the range                                             |
| `defaultPage`   | `number`                                    | `1`       | page at the start                                                                                     |
| `onPageChange`  | `(page: number) => void`                    | —         | called with the page that was asked for                                                               |
| `previousLabel` | `string`                                    | required  | name of the left arrow                                                                                |
| `nextLabel`     | `string`                                    | required  | name of the right arrow                                                                               |
| `pageLabel`     | `(page: number) => string`                  | required  | name of a page number, for example `Page 5`                                                           |
| `href`          | `(page: number) => string`                  | —         | renders the pages and the arrows as links; a click with Ctrl, Cmd, Shift or Alt leaves the page alone |
| `link`          | `ComponentType`                             | `<a>`     | the link of your router                                                                               |
| `variant`       | `'track' \| 'bare' \| 'compact'`            | `'track'` | numbers in a sunken track, numbers alone with a flat plate, or `5 / 24` between the arrows            |
| `size`          | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`      | inherited | sets `data-size`                                                                                      |
| `sliding`       | `'stretch' \| 'glide' \| 'bounce' \| 'off'` | inherited | how the plate travels                                                                                 |

## Rendered attributes

`<nav data-component="pagination" data-recipe="pagination" data-variant>` › `<div data-slot="pages" data-recipe="surface" data-surface="track|bar">` with the hover pill, the chosen pill and the cells. An arrow is a `Button` with `data-slot="step"`, a number a `Button` with `data-slot="page"`, the current one with `aria-current="page"`; the gap is a static `data-slot="gap"`.

## Behaviour

- Seven cells: the first page, the last one, the current page with its neighbours and up to two gaps. In a container narrower than 400 px there are five. When even they do not fit, for example numbers of six digits, the row scrolls sideways without a visible bar. A gap never stands for a single page.
- Every cell is as wide as the widest number, at least a circle of the height of a button; digits have one width.
- At an end the arrow is `aria-disabled` and keeps the focus.
- With `compact` the count is a `role="status"`, so a screen reader hears the new page.

## Example

```tsx
import { Pagination } from '@mattymroz/tessera/pagination'

<Pagination
  aria-label="Orders"
  count={24}
  page={page}
  onPageChange={setPage}
  previousLabel="Previous page"
  nextLabel="Next page"
  pageLabel={(number) => `Page ${number}`}
/>
```

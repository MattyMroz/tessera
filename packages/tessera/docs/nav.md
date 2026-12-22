# Nav

A column or a row of links to the pages of an app or the sections of a page, with one pill that slides to the current link and a lighter one that follows the pointer. Import: `@mattymroz/tessera/nav`.

## Props

`Nav`:

| Prop          | Type                                             | Default      | Notes                                                                                  |
| ------------- | ------------------------------------------------ | ------------ | -------------------------------------------------------------------------------------- |
| `aria-label`  | `string`                                         | required     | name of the navigation landmark                                                        |
| `orientation` | `'vertical' \| 'horizontal'`                     | `'vertical'` | a side column, or a row for the header of a site                                       |
| `variant`     | `'active' \| 'raised'` (the list `NAV_VARIANTS`) | `'active'`   | look of the pill of the current link: a flat fill, or a raised tile on a sunken column |
| `size`        | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`           | inherited    | sets `data-size`: height of a row and of a group label                                 |
| `sliding`     | `'stretch' \| 'glide' \| 'bounce' \| 'off'`      | inherited    | how the pill travels                                                                   |
| `children`    | `ReactNode`                                      | required     | `NavItem` elements, or `NavGroup` elements with items inside                           |

`NavGroup`:

| Prop       | Type        | Default  | Notes                                                                    |
| ---------- | ----------- | -------- | ------------------------------------------------------------------------ |
| `label`    | `ReactNode` | —        | small label over the items; without it the group only keeps the distance |
| `count`    | `ReactNode` | —        | number at the end of the label                                           |
| `children` | `ReactNode` | required | `NavItem` elements                                                       |

`NavItem` takes every native `<a>` prop except `className` and `style`, and:

| Prop      | Type            | Default  | Notes                                                                |
| --------- | --------------- | -------- | -------------------------------------------------------------------- |
| `href`    | `string`        | required | the address                                                          |
| `current` | `boolean`       | `false`  | marks the page the user is on (`aria-current="page"`); one item only |
| `link`    | `ComponentType` | `a`      | link component of the router, for example `next/link`                |
| `icon`    | `ReactNode`     | —        | icon before the name                                                 |
| `trail`   | `ReactNode`     | —        | count or shortcut at the end of the row                              |

## Rendered attributes

- `<nav data-component="nav" data-orientation data-size data-sliding>` with two pills before the items: `data-variant="hover"` and then the one from `variant`.
- A group is `<div data-slot="group">` with its label in `<div data-recipe="row" data-variant="group-label">`.
- An item is `<a data-recipe="row" data-variant="nav" data-focus="inset">` with `data-slot="icon"`, `data-slot="label"` and `data-slot="trail"`.

## Behaviour

- The current link is read from `aria-current` after every render, so the pill slides when the router changes the page. The first render places it without a flight.
- The hover pill hides on the current link, stays on the last link over gaps and group labels, and fades out when the pointer leaves the column. It follows the keyboard focus as well.
- Every link is a tab stop, as in any list of links; there are no arrow keys.
- The current state is a background, never a line at the side.
- Two pills never touch: links stand `--ts-space-segment` apart in a column and `--ts-space-inset` apart in a row.
- In a row every name is set in medium weight, so the current one does not move its neighbors. The pill stretches along the row and travels in one piece in a column.

## Overflow

A name that does not fit ends with an ellipsis; the icon and the trail keep their size. A row that does not fit goes on in the next line.

## Example

```tsx
import { Nav, NavGroup, NavItem } from '@mattymroz/tessera/nav'
import Link from 'next/link'

<Nav aria-label="Workspace">
  <NavGroup label="Research" count={2}>
    <NavItem href="/library" link={Link} current={path === '/library'} trail="38">Library</NavItem>
    <NavItem href="/notebooks" link={Link} current={path === '/notebooks'} trail="4">Notebooks</NavItem>
  </NavGroup>
</Nav>
```

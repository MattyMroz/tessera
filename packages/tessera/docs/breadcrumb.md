# Breadcrumb

The way from the top of a site or a folder tree down to the page you are on. The middle of a long path folds into a menu. Import: `@mattymroz/tessera/breadcrumb`.

## Props

`Breadcrumb`:

| Prop         | Type                                        | Default     | Notes                                                                                                                       |
| ------------ | ------------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------- |
| `aria-label` | `string`                                    | required    | name of the navigation                                                                                                      |
| `moreLabel`  | `string`                                    | required    | name of the button that opens the folded levels                                                                             |
| `variant`    | `'link' \| 'button' \| 'track'`             | `'link'`    | plain links, underlined under the pointer; buttons with a sliding highlight; or those buttons in a track with a raised page |
| `separator`  | `'chevron' \| 'slash'`                      | `'chevron'` | what stands between the levels                                                                                              |
| `shown`      | `number`                                    | `4`         | how many places the path takes before the middle folds, the menu button included; at least 2                                |
| `size`       | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`      | inherited   | sets `data-size`                                                                                                            |
| `sliding`    | `'stretch' \| 'glide' \| 'bounce' \| 'off'` | inherited   | how the highlight and the raised page travel                                                                                |
| `children`   | `ReactNode`                                 | required    | the `BreadcrumbItem`s, as direct children, from the top down                                                                |

`BreadcrumbItem`:

| Prop       | Type                          | Default  | Notes                                                                    |
| ---------- | ----------------------------- | -------- | ------------------------------------------------------------------------ |
| `href`     | `string`                      | —        | address of the level                                                     |
| `link`     | `ComponentType`               | `<a>`    | the link of your router, for example `next/link`                         |
| `onClick`  | `(event: MouseEvent) => void` | —        | without `href` it makes the level a button, for a path without addresses |
| `icon`     | `ReactNode`                   | —        | icon before the name                                                     |
| `children` | `ReactNode`                   | required | the name                                                                 |

An item without `href` and `onClick` is the page you are on: a `<span aria-current="page">`, not a link. An item outside `Breadcrumb` throws while rendering.

## Rendered attributes

`<nav data-component="breadcrumb" data-recipe="surface" data-surface="bar">` (`"track"` with `variant="track"`) › the pills of the `button` and `track` variants › `<ol data-recipe="breadcrumb" data-variant>` › `<li data-slot="step">` with the separator and the level. A level is `<a>`, `<button>` or `<span>` of the `row` recipe (`data-variant="nav"`, `data-slot="crumb"`).

## Behaviour

- A path longer than `shown` keeps the first level, the parent and the page. The levels between them open from the `…` button as a menu of links; `link`, `icon` and `onClick` work there too.
- The highlight of the `button` and `track` variants slides between the levels, follows the focus and stays on the `…` button while its menu is open.
- In the `link` variant the first name starts exactly at the edge of the column, so it lines up with a title below. A link is as high as its line of text, but it can be clicked over the whole height of a button.

## Overflow

The path keeps one line. The room is shared from the shortest name up, so the longest names are cut first; a cut name ends with an ellipsis and shows whole in the `title` under the pointer. A name is never wider than 36 characters.

## Example

```tsx
import { Breadcrumb, BreadcrumbItem } from '@mattymroz/tessera/breadcrumb'
import Link from 'next/link'

<Breadcrumb aria-label="You are here" moreLabel="Levels in between">
  <BreadcrumbItem href="/projects" link={Link}>Projects</BreadcrumbItem>
  <BreadcrumbItem href="/projects/site" link={Link}>Website</BreadcrumbItem>
  <BreadcrumbItem>Cover page</BreadcrumbItem>
</Breadcrumb>
```

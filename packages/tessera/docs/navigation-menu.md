# Navigation menu

The header of a web site: a row of items, some of which open a panel of links under the bar. One panel serves all items and travels between them. Behaviour of the popup and of the focus from Base UI (`NavigationMenu`); the look is composed from the recipes `row`, `item` and `surface` by the `navigation-menu` recipe. Import: `@mattymroz/tessera/navigation-menu`.

Links in a row without panels are a `Nav` with `orientation="horizontal"`. Commands of an app are a `Menubar`.

## Props

`NavigationMenu` takes every native `<nav>` prop except `className` and `style`, and:

| Prop         | Type                                                   | Default   | Notes                                                                                            |
| ------------ | ------------------------------------------------------ | --------- | ------------------------------------------------------------------------------------------------ |
| `aria-label` | `string`                                               | required  | name of the navigation landmark                                                                  |
| `menuLabel`  | `string`                                               | required  | name of the button and title of the sheet when the items do not fit                              |
| `closeLabel` | `string`                                               | required  | name of the button that closes the sheet                                                         |
| `panel`      | `'item' \| 'wide'` (the list `NAVIGATION_MENU_PANELS`) | `'item'`  | the panel stands under its item and is as big as its content, or it is as wide as the whole menu |
| `actions`    | `ReactNode`                                            | —         | buttons at the end of the bar; in the sheet they stand at the bottom, one size bigger            |
| `size`       | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                 | inherited | height of the items                                                                              |
| `sliding`    | `'stretch' \| 'glide' \| 'bounce' \| 'off'`            | inherited | how the highlight of the items travels                                                           |
| `children`   | `ReactNode`                                            | required  | `NavigationMenuItem` elements                                                                    |

`NavigationMenuItem`:

| Prop                      | Type        | Default  | Notes                                                                              |
| ------------------------- | ----------- | -------- | ---------------------------------------------------------------------------------- |
| `label`                   | `ReactNode` | required | name of the item                                                                   |
| `children`                | `ReactNode` | —        | the panel: `NavigationMenuGroup` elements                                          |
| `aside`                   | `ReactNode` | —        | a soft tile at the end of the panel, for one thing worth showing; not in the sheet |
| `footer`                  | `ReactNode` | —        | a soft tile under the panel, for a link or two                                     |
| `href`, `link`, `onClick` | —           | —        | instead of a panel: the item is a link; `link` is the link component of the router |
| `current`                 | `boolean`   | `false`  | the page the user is on, or the item whose panel has it                            |

`NavigationMenuGroup`: `label` (a small heading) or `aria-label`, and `NavigationMenuLink` elements as `children`.

`NavigationMenuLink` is an `Item` with a link: `href`, `title`, `description`, `icon`, `media`, `badge`, `trail`, `current`, `link` and `onClick`.

## Rendered attributes

- `<nav data-component="navigation-menu" data-recipe="navigation-menu" data-slot="bar" data-room="bar|list">` with `data-slot="lane"` (the highlight and an `<ul data-slot="items">`), `data-slot="end"` and, when the items do not fit, `data-slot="menu"`.
- An item is `<button|a data-recipe="row" data-variant="nav" data-slot="item">`; an open one has `aria-expanded="true"` and keeps the highlight while the pointer is in the panel.
- The panel is `<div data-recipe="surface" data-level="overlay" data-slot="panel" data-way="forward|backward">` in a portal, inside `<div data-slot="hanger" data-panel>`.

## Behaviour

- The mouse opens a panel after 100 ms on an item, so crossing the bar opens nothing. With a panel open the next item takes over at once.
- A slant from the item to the panel may cross other items: while the pointer heads for the panel, the item under it waits until the pointer rests for 100 ms. The gap between the item and the panel belongs to the panel. A pointer that leaves closes it after 100 ms.
- The panel travels by `translate` in `--ts-motion-duration-follow`; its size changes in one frame. The content comes from the side of the move and the old one leaves the other way, one after the other, so two texts never stand on each other. The first panel opens without motion, as every popup does.
- The panel hangs under the whole bar, not under the item, so it clears the line of the header. The menu takes the width and the height that are left in a row, so give it a flex row as its parent.
- With `panel="wide"` the panel stands still and only its content moves.
- When the items and the actions do not fit, a menu button takes their place and opens a `Sheet` with an `Accordion`: the same items, the panels unfold in place. The width is measured, so a long name or a translation cannot break the bar. Before the script runs, a menu narrower than 400 px shows the button.
- A link closes the panel and the sheet, also with a router that does not reload the page.

## Keyboard

Tab and the arrows go through the items. Enter and Space open and close a panel, ArrowDown opens it and moves to its first link; with a panel open the arrows along the bar take it with them. Tab goes from the item into its panel, and from the last link back to the bar, where the panel closes. Escape closes it and returns to the item. In right-to-left text the arrows of Base UI follow its `DirectionProvider`.

## Overflow

A long name in a panel ends with an ellipsis, a description wraps. A panel stays 16 px away from the edges of the window, its groups wrap when there is no room for them side by side, it opens upwards when there is more room above, and a panel taller than the window scrolls.

## Example

```tsx
import { NavigationMenu, NavigationMenuGroup, NavigationMenuItem, NavigationMenuLink } from '@mattymroz/tessera/navigation-menu'

<NavigationMenu aria-label="Main" menuLabel="Menu" closeLabel="Close the menu">
  <NavigationMenuItem label="Product">
    <NavigationMenuGroup label="Make">
      <NavigationMenuLink href="/translate" title="Translate" description="Pages in, pages out" />
      <NavigationMenuLink href="/clean" title="Clean" description="Old text off the art" />
    </NavigationMenuGroup>
  </NavigationMenuItem>
  <NavigationMenuItem label="Pricing" href="/pricing" />
</NavigationMenu>
```

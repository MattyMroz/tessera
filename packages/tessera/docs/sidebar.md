# Sidebar

A side column of an app that folds to a strip of icons. The icons stay where they are and the names move into tooltips. Its rows are `Nav`, its middle is `ScrollArea`, its names in the folded state are the bubble of `Tooltip`. Import: `@mattymroz/tessera/sidebar`.

## Parts

| Part                             | Notes                                                                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `Sidebar`                        | the column (`<aside>`); as tall as the element around it                                                                        |
| `SidebarHeader`, `SidebarFooter` | what stays above and below the scrolling middle: `Button`, `MenuTrigger`, `SidebarFold`, `SidebarWide`                          |
| `SidebarBody`                    | the scrolling middle: `Nav` elements                                                                                            |
| `SidebarFold`                    | the button that folds the column; takes `ButtonProps` without `children` and `onClick`, and needs `foldLabel` and `unfoldLabel` |
| `SidebarWide`                    | content without an icon to shrink to (a meter, a note); `display: none` while the column is folded                              |

Every part outside `Sidebar` throws while rendering.

## Props of `Sidebar`

| Prop             | Type                                                            | Default    | Notes                                                                                                     |
| ---------------- | --------------------------------------------------------------- | ---------- | --------------------------------------------------------------------------------------------------------- |
| `aria-label`     | `string`                                                        | required   | names the column and the scrolling region in it                                                           |
| `variant`        | `'island' \| 'flush' \| 'sunken'` (the list `SIDEBAR_VARIANTS`) | `'island'` | a surface of its own, a part of the page that ends with a line, or a gray column (`Nav variant="raised"`) |
| `folded`         | `boolean`                                                       | —          | controlled state                                                                                          |
| `defaultFolded`  | `boolean`                                                       | `false`    | first state of an uncontrolled column                                                                     |
| `onFoldedChange` | `(folded: boolean) => void`                                     | —          | called by `SidebarFold` and by the shortcut                                                               |
| `shortcut`       | `string`                                                        | —          | folds and unfolds, for example `'mod+b'` (`useShortcut` of `shortcut-field`)                              |
| `fill`           | `boolean`                                                       | `false`    | width of the element around it instead of `--ts-layout-sidebar`, for a panel of `Splitter`                |
| `size`           | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                          | inherited  | sets `data-size`: height of a row, size of an icon and the width of the folded column                     |

It also takes every native `<aside>` prop except `className` and `style`.

## Rendered attributes

- `<aside data-component="sidebar" data-recipe="surface" data-sidebar data-variant data-level data-surface data-inset="inset" data-folded data-fill data-size>`.
- `data-slot="header"`, `data-slot="footer"` and `data-slot="wide"`; the middle is a `ScrollArea`.
- In a folded column the row or the button under the pointer or the focus has `data-tooltip-trigger`, so it presses like every other anchor of a popup.

## Behaviour

- The folded column is as wide as one icon with the padding of a row (`2 × --ts-shape-control-side-icon + --ts-size-icon`) and its own padding. No icon changes its place in either direction.
- The corner is the corner of a row plus the padding around it, so both arcs share one center.
- The width changes in one frame. After unfolding the names fade in (`--ts-motion-duration-choice`); nothing else moves.
- The name of a row stays in the DOM with no width, so a screen reader reads it in both states. Counts, shortcuts and the second icon of a button are hidden; a group label becomes a short line of the same height, so the rows under it do not jump.
- The tooltip takes its text from the label of the row or from its `aria-label`. Going down the icons moves one bubble; keyboard focus shows it at once. A row that already has a `Tooltip` of its own keeps it.
- `SidebarFold` changes its name with the state and has `aria-controls`.
- A menu opened from a folded column covers the icons under it, unless `MenuContent` gets `side="right"`.
- The shortcut works from anywhere on the page, also from a field. A press that something else has already handled is left alone.

## Overflow

A long name ends with an ellipsis and its count keeps its place. The middle scrolls and fades at its ends; the header and the footer keep their height. The column never gets wider than the element around it.

## Example

```tsx
import { Button } from '@mattymroz/tessera/button'
import { Nav, NavItem } from '@mattymroz/tessera/nav'
import { Sidebar, SidebarBody, SidebarFold, SidebarFooter, SidebarHeader } from '@mattymroz/tessera/sidebar'

<Sidebar aria-label="Workspace" shortcut="mod+b" folded={folded} onFoldedChange={setFolded}>
  <SidebarHeader>
    <Button variant="solid" icon={<Plus />}>New page</Button>
  </SidebarHeader>
  <SidebarBody>
    <Nav aria-label="Pages">
      <NavItem href="/inbox" icon={<Inbox />} trail={4} current={path === '/inbox'}>Inbox</NavItem>
      <NavItem href="/drafts" icon={<FilePen />} current={path === '/drafts'}>Drafts</NavItem>
    </Nav>
  </SidebarBody>
  <SidebarFooter>
    <SidebarFold foldLabel="Fold the sidebar" unfoldLabel="Unfold the sidebar" />
  </SidebarFooter>
</Sidebar>
```

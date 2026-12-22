# ButtonGroup

Buttons and fields that belong together (`role="group"`), in three forms: tiles with a joint of 2 px, separate buttons on a shared track, or segments joined into one shape. Import: `@mattymroz/tessera/button-group`.

## Props

| Prop          | Type                                        | Default        | Notes                                                                                                                                                                                  |
| ------------- | ------------------------------------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`     | `'tiles' \| 'track' \| 'joined'`            | `'tiles'`      | `tiles`: every control keeps its own plate, round outside and almost square at the joints; `track`: buttons on a sunken track, like a `ToggleGroup`; `joined`: one shape without lines |
| `orientation` | `'horizontal' \| 'vertical'`                | `'horizontal'` | a row or a column; `joined` goes only across                                                                                                                                           |
| `size`        | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`      | inherited      | sets `data-size` on the group; set the size here, not on the buttons, so the corners fit the height                                                                                    |
| `sliding`     | `'stretch' \| 'glide' \| 'bounce' \| 'off'` | inherited      | how the highlight of a track travels                                                                                                                                                   |
| `aria-label`  | `string`                                    | required       | name of the group                                                                                                                                                                      |
| `ref`         | `Ref<HTMLDivElement>`                       | —              | the group element, e.g. the anchor of the menu of a split button                                                                                                                       |
| `children`    | `ReactNode`                                 | required       | `Button`, `MenuTrigger`, `SelectTrigger` and `Input` elements                                                                                                                          |

## Rendered attributes

- `tiles`: `<div role="group" data-component="button-group" data-recipe="join" data-join="x">` (`y` in a column). The `shape` pillar reads `data-join` and tells every direct child which of its corners are free and which meet a neighbor (`--ts-shape-free-start-start`, `-start-end`, `-end-start`, `-end-end`: 1 or 0, not inherited). The `control` recipe gives a free corner the corner of a control and a meeting one `--ts-shape-joint`, a seventh of the height, and takes `--ts-shape-joint-ease` off the side padding at a joint, so the content stays in the optical middle. Elements with `aria-hidden="true"`, such as the hidden field of a `Select`, do not count. The joint is `--ts-space-segment` (2 px) at every density.
- `track`: `<div role="group" data-component="button-group" data-recipe="surface" data-level="sunken" data-surface="track" data-inset="inset">` with one highlight that slides under the pointer, the same track as `ToggleGroup`: the gap to the buttons follows the size, not the density (`--ts-size-wrap` plus the stroke), and the radius of the track follows the radius of the control plus that gap, so its sides run along the buttons for every size, `corners` and `curve`. Use `ghost` buttons (the default variant); one primary action may stay `solid`.
- `joined`: `<div role="group" data-component="button-group" data-recipe="surface" data-surface="joined">`. The `shape` pillar gives the group the radius of a control (concentric with its parent) and its segments the radius 0, except the outer corners of the first and the last segment, which repeat the corners of the group so that the focus ring inside them follows the shape; the painted plate of every segment stays square, because rounded plates leave a line between two translucent segments at a fractional device pixel ratio; the `surface` recipe clips the segments to the group (`overflow: clip`, also along `corner-shape` in Chromium), paints no background and no padding, and paints the shadow of a `raised` segment or the neon glow of a `solid` accent segment on the group, while the segments paint none, so there is no line where two segments meet. With `outline` segments the group draws one outline along its own rounded edge (a `::after` ring over the segments, in `--ts-color-control-border`) and the segments draw no border of their own, so the corners stay continuous and nothing divides the segments; the ring keeps the neutral border color also for an `outline` segment with a tone. The focus ring of a segment is drawn inside it (the inset offset of the `focus` recipe), so the clip does not cut it.
- The group adds one DOM node; the buttons keep theirs.

## Behaviour

- Every button is its own Tab stop, as in v2; arrow keys do nothing in a group (arrows come with `role="toolbar"` in E4). Text and separators are not part of a group (no separator, W9).
- Segments take the width of their content; no segment is narrower than it is tall, and an icon-only segment is square.
- The group never breaks into a second line. When the room runs out, the buttons narrow down together to their height and cut their labels with an ellipsis (`title-when-cut` gives the full name). A group that must keep its labels goes into a `ScrollArea` of the consumer (E3, round E); the group does not scroll by itself.
- A field in a row of tiles takes the room that is left.
- In forced colors the transparent border of each segment of a `joined` group is forced into a visible line by the browser; this is the system mode, not a look of Tessera.

## Split button

A split button is a group of two tiles, an action `Button` and a `MenuTrigger` holding only the arrow; the menu anchors to the whole group through `anchor` of `MenuContent`, so it opens at the start edge of the group and `width="trigger"` makes it as wide as the group.

```tsx
'use client'

import { Button } from '@mattymroz/tessera/button'
import { ButtonGroup } from '@mattymroz/tessera/button-group'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@mattymroz/tessera/menu'
import ChevronDown from 'lucide-react/icons/chevron-down'
import { useRef } from 'react'

function ExportButton() {
  const group = useRef<HTMLDivElement>(null)
  return (
    <ButtonGroup aria-label="Export" ref={group}>
      <Button variant="solid">Export</Button>
      <Menu>
        <MenuTrigger variant="solid" aria-label="More export options" icon={<ChevronDown />} />
        <MenuContent anchor={group} width="trigger">
          <MenuItem>Pages as WebP</MenuItem>
          <MenuItem>Pages as PNG</MenuItem>
        </MenuContent>
      </Menu>
    </ButtonGroup>
  )
}
```

## Overflow

The group never breaks into a second line and never grows wider than its parent: its buttons narrow down together to their height and end their labels with an ellipsis. A group that must keep whole labels goes into a `ScrollArea` of the consumer (F20).

## Example

```tsx
import { Button } from '@mattymroz/tessera/button'
import { ButtonGroup } from '@mattymroz/tessera/button-group'
import Redo from 'lucide-react/icons/redo-2'
import Undo from 'lucide-react/icons/undo-2'

<ButtonGroup aria-label="History">
  <Button variant="soft" aria-label="Undo" icon={<Undo />} />
  <Button variant="soft" aria-label="Redo" icon={<Redo />} />
</ButtonGroup>
```

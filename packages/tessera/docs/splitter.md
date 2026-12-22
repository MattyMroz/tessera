# Splitter

Two or more panels in a row or a column whose sizes are dragged. The handle is the space between two panels and shows a short bar only under the pointer. Own code: `components/splitter/splitter-drive.ts` drives the pointer and the keys, `components/splitter/splitter-split.ts` counts the sizes, `components/splitter/splitter-magnet.ts` pulls a position to a stop. Import: `@mattymroz/tessera/splitter`.

## Parts

`<Splitter>` is the row or the column. It fills its parent, so the parent needs a height:

| Prop             | Type                                                            | Default        | Notes                                                                                                                                |
| ---------------- | --------------------------------------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `orientation`    | `'horizontal' \| 'vertical'`                                    | `'horizontal'` | panels side by side, or one above the other                                                                                          |
| `variant`        | `'follow' \| 'center' \| 'line'` (the list `SPLITTER_VARIANTS`) | `'follow'`     | `follow`: the bar stands beside the pointer; `center`: in the middle of the edge; `line`: panels without a gap, divided by a line    |
| `snap`           | `readonly number[]`                                             | `[1 / 2]`      | where a dragged edge holds, as shares of its two panels; `[]` turns the magnets off                                                  |
| `onSharesChange` | `(shares: readonly number[]) => void`                           | —              | once, when an edge is released, moved with a key or set back with a double click; one number for every panel in the units of `share` |

`<SplitterPanel>`:

| Prop                            | Type                           | Default | Notes                                                                                                 |
| ------------------------------- | ------------------------------ | ------- | ----------------------------------------------------------------------------------------------------- |
| `share`                         | `number`                       | `1`     | starting size as a part of the whole; a new number moves the panel, so saved shares can be given back |
| `min`                           | `number`                       | `120`   | smallest size in pixels                                                                               |
| `collapsible`                   | `boolean`                      | `false` | the panel closes when it is dragged below half of `min`                                               |
| `collapsed`, `defaultCollapsed` | `boolean`                      | `false` | controlled or uncontrolled                                                                            |
| `onCollapsedChange`             | `(collapsed: boolean) => void` | —       | when the edge closes or opens the panel                                                               |

`<SplitterHandle aria-label>` stands between every two panels. Its label is the name of the panel before it.

Every other `<div>` prop reaches the element. No part takes `className`, `style` or `render`. A part outside of `Splitter` throws.

## Rendered attributes

`<div data-component="splitter" data-recipe="splitter" data-variant data-orientation>` with `<div data-slot="panel" data-collapsed>` and `<div role="separator" tabindex="0" data-slot="handle">` in turns, and a `<span data-slot="bar">` in every handle. The handle has `aria-orientation`, `aria-controls` (the panel before it) and `aria-valuenow`, `aria-valuemin`, `aria-valuemax`: the size of the panel before it in percent of the two panels.

A panel is a grid with one cell, so its content fills it, and a size container (`container-type: inline-size`), so the content can follow its width. Its size is the `flex-grow` of `--ts-i-value`; its minimum is `--ts-i-inline-size` or `--ts-i-block-size`.

While an edge is dragged the handle has `data-dragging`, and `data-held` while a magnet holds it; pulled past an end, the two panels and the handle have `data-over`. The root has `data-crowded` when the minimums do not fit.

## Behaviour

- An edge changes only its two panels; every other panel keeps its size. The sizes are written as a CSS variable, without a render of React while dragging.
- When the window changes, the panels keep their shares and none gets smaller than its minimum.
- Past a minimum the two panels give way by a few pixels and spring back when released. A `collapsible` panel closes at half of its minimum and opens again when dragged back.
- Magnets: a dragged edge is pulled to a stop from 12 px on, the stronger the nearer it is, and holds there while the pointer is within 4 px; its bar is thicker then. It is never further than 4 px from the pointer. A stop below the minimum of a panel is left out. Alt turns the magnets off until it goes up. The keys do not stop at them.
- A closed panel gives its room and the gap to the panel across the edge, keeps its content mounted (`display: none`) and takes back its last size. When the content had the focus, the focus goes to the edge.
- Keys on an edge: the arrows move it by 8 px and with Shift by 80 px, Home and End to the smallest and the largest size, Enter closes or opens the collapsible panel. From right to left the arrows are mirrored.
- A double click brings back the proportion given in `share`; two quick pulls are not a double click. Escape during a drag brings back the sizes from before it.
- A drag ends with the button, also outside of the window and when the browser takes the pointer away. A selected text under the edge is not dragged instead of it.
- The area that catches the pointer is the gap and a few pixels of both panels: 15 px with a mouse, 31 px with a coarse pointer.
- With the motion `off` and under reduced motion the edge stops at the minimum without giving way.
- Splitters can stand inside each other's panels.

## Overflow

When the minimums do not fit, the splitter scrolls along its axis. A panel does not cut its content, so the shadow of a card stays whole; put long content in a scroll area.

## Example

```tsx
import { Splitter, SplitterHandle, SplitterPanel } from '@mattymroz/tessera/splitter'

<Splitter onSharesChange={saveShares}>
  <SplitterPanel share={shares[0]} min={160} collapsible collapsed={hidden} onCollapsedChange={setHidden}>
    <Card>…</Card>
  </SplitterPanel>
  <SplitterHandle aria-label="Folders" />
  <SplitterPanel share={shares[1]} min={320}>
    <Card>…</Card>
  </SplitterPanel>
</Splitter>
```

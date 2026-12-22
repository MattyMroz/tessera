# Leaves

A window divided into leaves. Every leaf holds one panel or a few of them as tabs, and every panel can be taken by its tab and put anywhere: into another leaf, in the place of another leaf, beside one, or along an edge of the window. The layout is plain JSON that the app keeps. Own code: `leaves-layout.ts` is the model and the repair of a saved layout, `leaves-arrange.ts` counts the rectangles, `leaves-drop.ts` knows the zones, `leaves-drive.ts` measures and places, `leaves-carry.ts` carries a panel, `leaves-resize.ts` moves an edge, `leaves-focus.ts` moves the focus. Import: `@mattymroz/tessera/leaves`.

## Words

- **Panel (pane):** content with a name and an icon, such as Layers or Notes.
- **Leaf:** a rectangle with one panel, or with a few as tabs.
- **Split:** columns or rows of leaves and further splits.
- **Main panel:** one in a window, such as the canvas. It always stays, takes no tabs, cannot be moved and gets the free room.

## Props

`Leaves` fills its parent, so the parent needs a height:

| Prop             | Type                                 | Default     | Notes                                                                                                                                                       |
| ---------------- | ------------------------------------ | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `layout`         | `LeavesLayout`                       | required    | the layout to show; the app keeps it, like the value of a field                                                                                             |
| `onLayoutChange` | `(layout: LeavesLayout) => void`     | required    | the new layout, once for a drop, a chosen tab, a closed panel or a released edge                                                                            |
| `panes`          | `Record<string, LeavesPane>`         | required    | every panel the layout may hold, by its id; keep the object outside of the component or memoized, so a new layout does not render the content of the panels |
| `labels`         | `LeavesLabels`                       | required    | every text of the element                                                                                                                                   |
| `look`           | `'islands' \| 'joined' \| 'drawers'` | `'islands'` | separate islands; leaves that touch and share a line; islands over a main panel that takes the whole window (the list `LEAVES_LOOKS`)                       |

`LeavesPane`:

| Field      | Type                                | Default                      | Notes                                                                                              |
| ---------- | ----------------------------------- | ---------------------------- | -------------------------------------------------------------------------------------------------- |
| `title`    | `string`                            | required                     | the name on the tab and in the menus                                                               |
| `icon`     | `ReactNode`                         | required                     | the icon on the tab; a folded leaf shows only the icons                                            |
| `children` | `ReactNode`                         | required                     | the content; it fills the leaf under its bar and is mounted once, while the panel is in the layout |
| `min`      | `{ width: number; height: number }` | `{ width: 160, height: 96 }` | smallest size of the content in pixels; the bar comes on top of the height                         |
| `closable` | `boolean`                           | `false`                      | adds Close to the menu of the panel                                                                |
| `dirty`    | `boolean`                           | `false`                      | the panel has a change that is not saved: a dot on its icon, and the name from `labels.dirty`      |

`LeavesLabels`: `tabs` (name of every bar of tabs), `menu` (name of the button with the menu), `moveLeft`, `moveRight`, `moveUp`, `moveDown`, `join` and `swap` (menus with the other leaves), `close`, `asTab` and `asSwap` (the two choices in the middle of a leaf), `dirty(title)` (name of a panel with a change that is not saved), and two functions for a screen reader: `moved(title, place)` and `closed(title)`. `place` says where the panel went: `{ kind: 'into' | 'swap', near }`, `{ kind: 'beside', near, side }` or `{ kind: 'edge', side }`.

Every other `<div>` prop reaches the element. It takes no `className`, `style` or `render`.

## Layout

```ts
type LeafNode = { type: 'leaf'; id: string; panes: string[]; active: string; bar: 'labels' | 'icons' | 'hidden'; from?: string }
type SplitNode = { type: 'split'; id: string; axis: 'columns' | 'rows'; children: LayoutNode[]; sizes: number[] }
type LeavesLayout = { version: 1; main: string; root: LayoutNode; closed?: Record<string, PaneHome> }
```

`sizes` are shares that add up to 1. `from` is the leaf that gave this one its room. `closed` remembers the place of every closed panel. The functions below never change the layout they are given and return the same object when nothing changes:

| Function                             | What it does                                                                                                                                                                                                                                        |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `repairLayout(saved, fallback, ids)` | reads a saved layout from unknown JSON: drops unknown and doubled panels, empty leaves and needless splits, mends sizes and ids, and returns `fallback` when the version is another one or the main panel is gone. `ids` are the panels the app has |
| `openPane(layout, id)`               | shows the panel; a closed one comes back to the place and the size it had, a new one goes to the right edge                                                                                                                                         |
| `closePane(layout, id)`              | closes the panel; its room goes back to the leaf that gave it, or to the main panel                                                                                                                                                                 |
| `dropPane(layout, id, target)`       | moves the panel: `{ kind: 'into', leaf, index }`, `{ kind: 'swap', leaf }`, `{ kind: 'beside', leaf, side }` or `{ kind: 'edge', side }`                                                                                                            |
| `panesOf(layout)`                    | ids of the open panels                                                                                                                                                                                                                              |

## Where a panel lands

The pointer is over, in this order:

1. a bar of tabs: between two tabs, at the black line;
2. the edge of the window, 24 px: a column or a row along the whole edge, with the size the panel had, at most a third of the window. The main panel gives the room;
3. a side of a leaf, a quarter of its shorter side: half of that leaf. Beside the main panel it keeps its own size instead of taking half;
4. the middle of a leaf: its left half adds the panel as a tab, its right half swaps the two. A small switch above the hand says which. The middle of the main panel takes nothing.

The gray rectangle is the result: it is counted by the same functions as the drop, so the panel lands exactly there. In a row or a column where the panel already is, a side only changes the order and every leaf keeps its size.

## Rendered attributes

`<div data-component="leaves" data-recipe="leaves" data-look>`. Leaves, panels and edges are siblings and get their place from `--ts-i-x`, `--ts-i-y`, `--ts-i-inline-size` and `--ts-i-block-size`, so a move changes numbers and never the parent of the content:

- `[data-slot="leaf"]` with `data-leaf`, `data-main`, `data-shown`, `data-floating`, `data-bar`, `data-names` (`chosen` or `none` when the names do not fit) and `data-traded`, the leaf that would get the other panel. In it `[data-slot="bar"]` with the tabs, `[data-slot="grip"]` and the menu. A tab has `data-tab` and, in the hand, `data-carried`; the icon of a `dirty` panel holds `[data-slot="unsaved"]`;
- `[data-slot="rail"]` with `data-axis`: the icons of a folded leaf;
- `[data-slot="pane"]` with `data-pane`, `data-main` and `data-shown`: `role="tabpanel"`, or `role="region"` in a leaf without a bar. In it `[data-slot="content"]`, a size container, so the content can follow its width;
- `[data-slot="handle"]` with `data-split`, `data-index`, `data-dragging` and `data-held`: `role="separator"` with its value in percent;
- `[data-slot="ghosts"]`, `[data-slot="offer"]` and `[data-slot="carry"]`: the preview, the switch in the middle of a leaf and the panel in the hand;
- `[data-slot="news"]`, `role="status"`: the last move for a screen reader.

While a panel is carried the root has `data-carrying`. The root gets `data-placed` when the script has measured the window; before that the leaves are hidden, because their place is not known yet.

## Behaviour

- A press on a tab that moves 6 px takes the panel; a shorter one is a click. The empty part of a bar takes the shown panel. Escape, a lost pointer and a release outside of the window put it back.
- React renders once for a drop, a chosen tab or a released edge. While a panel is carried or an edge is moved, only CSS variables change.
- Leaves stand on their new places in one frame. Only the preview slides, the leading side first and across stiffly, and the panel in the hand flies to its new tab.
- An edge changes two neighbours and keeps the least size of both. It catches at a quarter, a half and three quarters, and not while Alt is held. Past the end the bar gives way and springs back. A double click makes the two even, or gives a leaf beside the main panel a quarter of the window. Escape brings the sizes back.
- When the names of the tabs do not fit, only the chosen tab keeps its name, cut with an ellipsis when it is long, then none. The full name stays in the title and for a screen reader.
- When the least sizes do not fit, the leaf farthest from the main panel folds to its icons, then the next one. An icon opens its panel over the main one until Escape or a press elsewhere. The saved layout does not change, and the leaf unfolds when there is room.
- Sides are physical: `left` stays left from right to left. The bars are mirrored.
- With the motion `off` and under reduced motion nothing slides or flies.

## Keyboard

- F6 and Shift+F6 go through the leaves. Tab goes from a bar to its panel and on to the next leaf, then to the edges.
- Left and Right move between tabs, Enter and Space choose.
- The menu of a leaf (its button, or Shift+F10 on a tab) moves a panel left, right, up or down, adds it as a tab, swaps it or closes it. Moving again goes on: over the main panel, into the next leaf, out on its other side, along the edge of the window.
- On an edge the arrows move it by 8 px, with Shift by 80 px, Home and End to its ends.

## Example

```tsx
import { Leaves, repairLayout, type LeavesPanes } from '@mattymroz/tessera/leaves'

const PANES: LeavesPanes = {
  canvas: { title: 'Canvas', icon: <Square />, min: { width: 320, height: 240 }, children: <Canvas /> },
  layers: { title: 'Layers', icon: <Layers />, closable: true, children: <LayerTree /> },
}

const [layout, setLayout] = useState(() => repairLayout(readSaved(), START, Object.keys(PANES)))

<Leaves layout={layout} onLayoutChange={setLayout} panes={PANES} labels={LABELS} />
```

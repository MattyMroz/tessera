# Toolbar

A bar of tools, across or down, with one highlight that slides under the pointer over the whole bar and one tooltip that travels with it. The roving focus and the roles come from Base UI `Toolbar`; the sliding, the choice of a tool and the tooltips are Tessera's own. Import: `@mattymroz/tessera/toolbar`.

## Props

`Toolbar`:

| Prop          | Type                                        | Default            | Notes                                                                                                                                                        |
| ------------- | ------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `aria-label`  | `string`                                    | required           | name of the bar                                                                                                                                              |
| `orientation` | `'horizontal' \| 'vertical'`                | `'horizontal'`     | across or down; the arrow keys follow it                                                                                                                     |
| `variant`     | `'raised' \| 'track' \| 'bare'`             | `'raised'`         | `raised` is an island with the chosen tool on a quiet gray plate; `track` is a sunken capsule with a raised plate; `bare` has no background and a flat plate |
| `plate`       | `'quiet' \| 'solid'`                        | `'quiet'`          | `solid` fills the plate of the chosen tool with the accent                                                                                                   |
| `tooltipSide` | `'top' \| 'bottom' \| 'left' \| 'right'`    | `'top'`, `'right'` | side of the tooltips; above a bar that goes across, to the right of one that goes down                                                                       |
| `disabled`    | `boolean`                                   | `false`            | disables every tool                                                                                                                                          |
| `size`        | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`      | inherited          | sets `data-size`                                                                                                                                             |
| `sliding`     | `'stretch' \| 'glide' \| 'bounce' \| 'off'` | inherited          | how the highlight and the plate travel                                                                                                                       |
| `children`    | `ReactNode`                                 | required           | the tools                                                                                                                                                    |

Every tool (`ToolbarButton`, `ToolbarToggle`, `ToolbarItem`, `ToolbarMenu`) takes:

| Prop        | Type        | Default  | Notes                                                                        |
| ----------- | ----------- | -------- | ---------------------------------------------------------------------------- |
| `label`     | `string`    | required | name of the tool, shown in its tooltip                                       |
| `icon`      | `ReactNode` | —        | the icon; a tool without one shows its name                                  |
| `showLabel` | `boolean`   | `false`  | shows the name beside the icon; then the tooltip appears only for a shortcut |
| `shortcut`  | `string`    | —        | keys shown after the name in the tooltip; the page listens for them itself   |
| `disabled`  | `boolean`   | `false`  | dims the tool; it keeps its place in the arrow keys and its tooltip          |

- `ToolbarButton`: an action. Also takes `onClick` and the other props of a `<button>`.
- `ToolbarToggle`: on or off (`aria-pressed`). `pressed`, `defaultPressed`, `onPressedChange`.
- `ToolbarGroup`: named with `aria-label`. With `value` or `defaultValue` it is a choice of one tool (`role="radiogroup"`) between `ToolbarItem`s with their own `value`, and calls `onValueChange`. Without them it only groups buttons (`role="group"`).
- `ToolbarMenu`: a tool that opens a menu; its children are the items of `Menu`.
- `ToolbarSeparator`: a short line between groups.

A part outside of its host throws while rendering.

## Rendered attributes

`<div data-component="toolbar" data-recipe="toolbar" data-variant data-plate>` holds the size › the wrapper of `TooltipBar` › `<div role="toolbar" data-slot="bar" data-recipe="surface" data-orientation>`, which takes every other prop and starts with the highlight; a group is `<div data-slot="group">` with its own plate before its tools; a tool is `<button data-recipe="control" data-variant="ghost" data-slot="tool" data-focus="inset">`.

## Behaviour

- The bar is one tab stop. The arrows of its direction move between the tools and wrap around, Home and End go to the first and the last one. They move the focus only; Enter, Space or a click choose.
- The highlight slides from tool to tool over separators and disabled tools without stopping on them, and stays on a menu tool while its menu is open.
- On the solid plate the icon takes the color of the text on the tint. It turns in the frame in which the edge of the travelling plate crosses the middle of the icon (`toolbar-ink.ts`), so it is never light on a light bar.
- The first tooltip waits 400 ms, the next ones open at once and slide; a click closes it.

## Overflow

The bar is as long as its tools. In a parent that is narrower, or lower for a bar that goes down, it scrolls without a visible scroll bar, and the focus brings a hidden tool into sight. There is no menu for the tools that do not fit; put rare ones into a `ToolbarMenu`.

## Example

```tsx
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarItem, ToolbarSeparator, ToolbarToggle } from '@mattymroz/tessera/toolbar'

<Toolbar aria-label="Canvas">
  <ToolbarGroup aria-label="Tool" defaultValue="select">
    <ToolbarItem value="select" label="Select" shortcut="V" icon={<MousePointer2 />} />
    <ToolbarItem value="comment" label="Comment" shortcut="C" icon={<MessageSquare />} />
  </ToolbarGroup>
  <ToolbarSeparator />
  <ToolbarToggle label="Show grid" shortcut="G" icon={<Grid3x3 />} />
  <ToolbarButton label="Undo" shortcut="Ctrl+Z" icon={<Undo2 />} onClick={undo} />
</Toolbar>
```

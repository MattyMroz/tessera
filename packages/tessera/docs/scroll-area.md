# Scroll area

A named region that scrolls natively, with a 4 px bar of its own laid over the padding instead of the bar of the system. The behaviour is Tessera's own, not Base UI's: Base UI writes the place of the thumb from a script on every scroll event and jumps to the pressed place of the track. Import: `@mattymroz/tessera/scroll-area`.

## Props

| Prop          | Type                                   | Default      | Notes                                                                                                              |
| ------------- | -------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------ |
| `aria-label`  | `string`                               | required     | name of the region; it takes the focus when it scrolls, so it needs a name                                         |
| `orientation` | `'vertical' \| 'horizontal' \| 'both'` | `'vertical'` | which way it scrolls; the other way is closed, so it never gets a bar                                              |
| `bar`         | `'thin' \| 'grow' \| 'always'`         | `'thin'`     | `thin` shows under the pointer; `grow` also doubles its width while the pointer is on it; `always` stays           |
| `maxHeight`   | `number`                               | —            | height in pixels at which it starts to scroll; without it the area fills the element around it                     |
| `fade`        | `boolean`                              | `true`       | fades the content over the last 12 px at an edge with more behind it; an area that scrolls `both` ways has no fade |
| `size`        | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | inherited    | sets `data-size`: the width of the bar and the shortest thumb                                                      |
| `children`    | `ReactNode`                            | required     | the content                                                                                                        |

`ref`, `onScroll`, `id` and every other `<div>` prop except `className` and `style` reach the element that scrolls, not the wrapper.

## Height

- `maxHeight` in a card or a popover.
- Otherwise the element around it: a height, a `max-height`, or a place in a flex column. That element has no padding of its own; the padding belongs to the content.

## Rendered attributes

`<div data-component="scroll-area" data-recipe="scroll-area" data-orientation data-bar data-size>` with `<div role="region" data-slot="viewport">` › `<div data-slot="content">`, and for every way a `<div data-slot="lane" data-axis="y|x" aria-hidden>` › `<span data-slot="thumb">`. The script adds `data-shown` on the root, `data-overflow` and `data-held` on a lane.

## Behaviour

- The bar shows in one frame when the pointer enters the area and fades out in `--ts-motion-duration-linger` (800 ms) after it leaves. It also shows while the content scrolls without a pointer: from the keyboard, by touch or from a script.
- The lane is 12 px wide around a 4 px bar. The thumb can be dragged, also outside of the area. A press beside the thumb turns a page of nine tenths of the area towards the pointer. The wheel over the bar scrolls the area. None of them moves the focus.
- In a horizontal area an ordinary mouse wheel moves the content sideways; at its end the page scrolls on.
- The area is a tab stop only when there is something to scroll. The arrows, Page Up, Page Down, Space, Home and End are the ones of the browser.
- While the content scrolls, the thumb and the fades run on a scroll timeline (`ScrollTimeline`), so no script runs in a frame. At the end of the scroll they are written down and the animations are gone: at rest the area has no animation and no compositor layer, also with `bar="always"`. In a browser without `ScrollTimeline` a scroll listener writes them, one frame behind the content.
- Sizes are measured only when the area, its content or a lane changes its size, or the theme changes.

## In a card

An area placed directly in a card, a popover or a dialog runs to the edges of that surface and gives its content the same padding back, so the text stays in its column and the bar lies on the padding. First or last in the surface it takes over the round corners, and the bar stops before them.

## Example

```tsx
import { ScrollArea } from '@mattymroz/tessera/scroll-area'

<Card>
  <CardHeader level={3} title="Activity" />
  <ScrollArea aria-label="Activity" maxHeight={184}>
    <ul>…</ul>
  </ScrollArea>
</Card>

<aside className="flex max-h-dvh w-60">
  <ScrollArea aria-label="Pages">
    <div className="px-3">
      <Nav aria-label="Pages of the app">…</Nav>
    </div>
  </ScrollArea>
</aside>
```

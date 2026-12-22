# Tooltip

Short visual label for a control on hover and keyboard focus. Tessera's own element (`components/tooltip/tip-group.ts`): the trigger props come from Base UI `useRender`, the popup is a `popover="manual"` element in the top layer styled by the `surface` recipe. Import: `@mattymroz/tessera/tooltip`.

## Parts

| Part         | Props                                                                                                                                                                                                                                                                                                                                     | Notes                                                                                                                                                                                                      |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Tooltip`    | `content: ReactNode`, `variant?: 'capsule' \| 'bubble'` (default `'capsule'`), `side?: 'top' \| 'bottom' \| 'left' \| 'right'` (default `'top'`), `arrow?: boolean` (default: only a bubble has one), `appear?: 'grow' \| 'slide' \| 'fade' \| 'none'` (default `'slide'` for a capsule, `'grow'` for a bubble), `children: ReactElement` | the child is the trigger and must accept a `ref` and spread props (a native element or `Button`); outside a bar it owns its popup                                                                          |
| `TooltipBar` | `orientation?: 'horizontal' \| 'vertical'` (default `'horizontal'`), `variant?`, `side?` (default `'top'` for a horizontal bar, `'right'` for a vertical one), `arrow?`, `appear?`, `children`                                                                                                                                            | renders the bar group `div` with `data-component="tooltip-bar"` (flex row or column, gap `--ts-space-inset`); one popup for every `Tooltip` inside; `variant`, `side`, `arrow` and `appear` of the bar win |

The trigger keeps its own accessible name: give icon-only triggers `aria-label`. While its tooltip is shown the trigger has `aria-describedby` pointing at the popup, which has `role="tooltip"`. No part takes `className` or `style`.

## Rendered attributes

Popup: `popover="manual"`, `role="tooltip"`, `data-recipe="surface"`, `data-surface`, `data-inset="inset"`, `data-level="overlay"`, `data-variant="tooltip"`, `data-look` (the `variant`), `data-appear`, `data-material="solid"`, `data-side`, `data-open` while shown, `data-snap` and `data-instant` for one frame while it is placed; the instance values `--ts-i-tip-x`, `--ts-i-tip-y`, `--ts-i-tip-width`, `--ts-i-tip-arrow`, and `--ts-i-tip-room` and `--ts-i-tip-squish` on a label. Inside: `[data-slot='arrow']` and `[data-slot='clip']` with one `[data-slot='label']` (two while the text changes: the old one with `data-leaving`, the new one with `data-entering` until it is placed; a label carries `data-squish` for the one frame its squeeze is set). Trigger: `data-tooltip-trigger`. A popup that was never shown or has closed renders no DOM.

## Two looks

- `capsule` is redrawn from a film the owner starred (https://x.com/23grach/status/2118005504228069731). It has no arrow, stands `--ts-space-group` away from its trigger and takes the size one step below it. In a bar it travels in one piece: both edges share the spring of `--ts-motion-duration-climb`. The old text fades in `--ts-motion-duration-press-in`, the new one comes in after that for `--ts-motion-duration-hover-out`, at its full size, from the start edge; where the capsule is still too short for it, a mask on the clip fades its end into the side padding, so no letter is squeezed or cut. It goes the way it came: the fade and 4 px, for `--ts-motion-duration-hover-out`.
- `bubble` is as tall as a control and has an arrow. In a row its front edge goes first and the back edge follows, and its text is squeezed to the width of the bubble on the way. The points below about the arrow, the stretch and the squeeze are about the bubble.

## Behaviour

- The first tooltip opens 400 ms after the pointer enters its trigger (`TOOLTIP_OPEN_DELAY`) and fades in for `--ts-motion-duration-hover-out`. What else it does is the `appear` prop: `grow` scales it from `--ts-motion-appear-scale` (0.9) out of the tip of the arrow, `slide` moves it `--ts-motion-appear-shift` (4 px) away from its trigger, both for `--ts-motion-duration-follow`; `fade` only fades; `none` shows it in one frame.
- Leaving a lone trigger, or a bar, closes the tooltip after 100 ms (`TOOLTIP_CLOSE_DELAY`); it fades out for `--ts-motion-duration-press-in`.
- A tooltip opened while another one is shown, or within 400 ms after one closed (`TOOLTIP_GROUP_GRACE`), opens at once in place without the entrance. Lone tooltips never fly between each other.
- In a row one popup slides to the next trigger like the hover pill it rides with (`components/tooltip/tip-course.ts`): the front edge and the arrow go first (`--ts-motion-duration-follow-lead`), the back edge follows (`--ts-motion-duration-follow-trail`), so the bubble stretches on the way, and a new target during the move takes over the place and the speed. In a column, and between rows, it travels rigid for `--ts-motion-duration-follow` (`translate` and `width`). `data-sliding` chooses `glide`, `bounce` or `off` here too. The old text fades out and blurs while the new one fades in and sharpens (`--ts-motion-swap-blur`) over the same time, and in every frame both are as wide as the popup: the new one starts squeezed (`scale` on the inline axis, never above 1, from `--ts-i-tip-squish`) to the current width and spreads with the popup, the old one squeezes to the new width. Above and below the trigger the text stands and squeezes in the middle, on the right of it from its left, on the left from its right. A label that is still coming in takes a new text in place, so a fast sweep never leaves the popup empty. At rest the label keeps `--ts-motion-press-rest`, so the text does not snap to another pixel when the squeeze ends. A text longer than the narrow measure stays on one line and ends with an ellipsis. The width and the blur are named exceptions to compositor-only motion (`test/guards/css-layers.ts`).
- In a bar the popup stays on its last trigger as long as the pointer is inside the bar group, gaps included, without a time limit (the sliding standard, `docs/plans/e3-sliding.md`).
- The keyboard focus (`:focus-visible`) opens the tooltip at once; Escape and a blur close it, except a blur to another trigger of the same bar, where the popup moves on like for the pointer. A press on the trigger, Enter and Space close it, and so do the arrows, Home, End, Page Up and Page Down on a trigger with a value (`aria-valuenow`), because they can move the trigger away from its tooltip; it opens again only after the pointer or the focus leaves the trigger and comes back. Touch pointers open nothing.
- Scrolling the page or any pane closes the tooltip.
- The popup opens on its side and flips to the opposite side when there is no room there: above the trigger, below it without room above; a vertical bar on the right, on the left without room on the right. Along the edge it stays inside the window; the arrow keeps pointing at the middle of the trigger.
- The colours are inverted against the mode (`--ts-color-tooltip`, `--ts-color-tooltip-label`).
- The arrow is one `<svg data-slot="arrow">` in a `2 × --ts-size-arrow` box centred on the popup edge, turned by `--ts-shape-arrow-turn` per side, in the colour of the popup. Its path (`components/tooltip/tip-arrow.ts`) is computed once per placement from the real edge under it (the side length, the corner radius of the popup and the arrow offset): a tip rounded by a quarter of `--ts-size-arrow`, 45° sides that run to the edge, and a Bézier blend tangent to both the side and the edge, so the arrow meets a straight edge and the arc of a capsule alike without a notch or a spike. The popup sits `--ts-space-inset` away from its trigger, `--ts-size-arrow-reach` more with the arrow.
- The popup follows the `size` axis like a control: text in the size step, one line as tall as a control, the side padding, radius and corner shape of a control. A long text stays on one line and ends with an ellipsis at `--ts-type-measure-narrow`.
- The popup takes the subtree axes of its trigger (`size`, `density`, `corners`, `curve`, `motion`, `parts/scope.ts`), copied every time it is placed.
- With the motion `off` or under the system reduced motion nothing slides or moves; under the reduced motion the fade stays.
- The popup does not take the pointer (`pointer-events: none`): moving onto it counts as leaving the trigger.

## Example

```tsx
import { Button } from '@mattymroz/tessera/button'
import { Tooltip, TooltipBar } from '@mattymroz/tessera/tooltip'
import Redo2 from 'lucide-react/icons/redo-2'
import Undo2 from 'lucide-react/icons/undo-2'

<TooltipBar>
  <Tooltip content="Undo">
    <Button aria-label="Undo" icon={<Undo2 />} />
  </Tooltip>
  <Tooltip content="Redo">
    <Button aria-label="Redo" icon={<Redo2 />} />
  </Tooltip>
</TooltipBar>
```

# Progress ring

Progress on a circle, for places too small for a bar: a `span` with `role="progressbar"` from Base UI (`Progress.Root`), drawn by the `progress-ring` recipe. Import: `@mattymroz/tessera/progress-ring`.

## Props

| Prop                            | Type                                                                    | Default   | Notes                                                                                                        |
| ------------------------------- | ----------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------ |
| `value`                         | `number \| null`                                                        | required  | from 0 to `max`; a value outside is clamped; `null` is a task of unknown length: a quarter of the ring turns |
| `max`                           | `number`                                                                | required  | the value of a finished task                                                                                 |
| `aria-label`, `aria-labelledby` | `string`                                                                | required  | one of the two                                                                                               |
| `layout`                        | `'bare' \| 'inside'` (the list `PROGRESS_RING_LAYOUTS`)                 | `'bare'`  | `inside` writes the value in the middle and makes the ring twice as tall as a button of the same size        |
| `format`                        | `(value: number) => string`                                             | `String`  | the value as people read it: the text in the middle and `aria-valuetext`                                     |
| `icon`                          | `ReactNode`                                                             | —         | only with `bare`: an icon in the middle; with a `tone` it takes its color                                    |
| `tone`                          | `'neutral' \| 'accent' \| 'danger' \| 'success' \| 'warning' \| 'info'` | —         | sets `data-tone`; without it the arc has the color of a solid button (`--ts-color-tint`)                     |
| `size`                          | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                  | inherited | sets `data-size`: 16, 20, 24, 28 and 36 px, or twice as much around a value                                  |

Every other `<span>` prop reaches the element. ProgressRing takes no `className`, `style` or `render`.

## How the circle is made

- The stroke is the unit of the drawing: the `viewBox` is 8 strokes wide (alone) or 16 (around a value), and the circle touches its edges from inside. So the center of the ring is the center of the box at every size and zoom, nothing is cut off, and the stroke is an eighth of a button of the same size in both forms: 2, 2.5, 3, 3.5 and 4.5 px.
- The arc is a path that starts at 12 o'clock and stops a little before it, with `pathLength` set to the share of the circle it covers. `stroke-dasharray` is then the share itself, and an unfinished arc cannot close: from 93% (alone) or 96.5% (around a value) up to the end one small gap stays. Only `max` draws the closed circle.
- The centers of the round ends stand on the value, so half reaches from 12 to 6 o'clock.
- The text in the middle is centered like the label of a button: by the height of its capital letters. While the value changes, every digit has the same width, so the text does not jump; a finished value stands still, so it gets ordinary digits and `100%` fits the smallest ring too.

## Rendered attributes

`<span role="progressbar" aria-valuemin aria-valuemax aria-valuenow aria-valuetext data-component="progress-ring" data-recipe="progress-ring" data-layout data-tone data-size data-grows>` with `data-slot="track"`, two `data-slot="arc"` (one of them `data-shown`) or one `data-slot="turn"` around the `data-slot="mark"` that turns, and `data-slot="icon"` or `data-slot="label"`.

## Behaviour

- A new value fades in the new part of the arc in `--ts-motion-duration-scene` (250 ms); a smaller value fades out the part that is gone. The two arcs take turns, so the part they share never gets paler. Only `opacity` moves.
- An unknown length turns with the shared `ts-spin`, also when motion is reduced: it is the only sign that something happens.
- In the icon slot of a button, a field or a menu row the ring stands where the icon would.
- In forced colors the arc is `Highlight` and the track `GrayText`.

## Overflow

Around a value there is room for 4 characters at every size (`100%`). A longer text leaves the ring; put it beside the ring instead.

## Example

```tsx
import { ProgressRing } from '@mattymroz/tessera/progress-ring'

<ProgressRing layout="inside" aria-label="Storage used" value={64} max={100} format={(value) => `${value}%`} />
<ProgressRing aria-label="Downloading page 12" value={40} max={100} icon={<ArrowDown />} />
<ProgressRing aria-label="Looking for updates" value={null} max={100} />
```

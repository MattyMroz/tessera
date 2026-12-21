# Slider

A value or a range on a track: a white fill in the track of the toggle group, with a grip at each end that can move. Own code, no provider: the track has `role="slider"` and `components/slider/slider-drive.ts` drives the pointer, the keys and the flights. Import: `@mattymroz/tessera/slider`.

## Props

`Slider`:

| Prop                    | Type                                        | Default   | Notes                                                                                             |
| ----------------------- | ------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------- |
| `min`, `max`            | `number`                                    | required  | ends of the range                                                                                 |
| `step`                  | `number`                                    | `1`       | a range of at most 12 steps is stepped: step dots and stops                                       |
| `value`, `defaultValue` | `number`                                    | `min`     | controlled or uncontrolled value                                                                  |
| `onValueChange`         | `(value) => void`                           | —         | on every change of the value                                                                      |
| `onValueCommit`         | `(value) => void`                           | —         | once when a drag ends, at once for a key and for a typed value                                    |
| `label`                 | `ReactNode`                                 | —         | visible name over the start of the track; without it `aria-label` or `aria-labelledby`            |
| `layout`                | `'above' \| 'inside' \| 'bare'`             | see notes | where the value stands: over the end of the track, in the fill, nowhere; `inside` without a label |
| `format`                | `(value) => string`                         | the value | text of the value and `aria-valuetext`                                                            |
| `editLabel`             | `string`                                    | —         | turns the value over the track into a text field and names it                                     |
| `ends`                  | `[ReactNode, ReactNode]`                    | —         | texts under both ends of the track                                                                |
| `size`                  | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`      | inherited | height of the fill = control height                                                               |
| `sliding`               | `'stretch' \| 'glide' \| 'bounce' \| 'off'` | inherited | how the fill travels after a tap or a key                                                         |
| `disabled`              | `boolean`                                   | `false`   | `aria-disabled`, dimmed, out of the tab order                                                     |

`SliderRange` takes the same props with a pair `[low, high]` instead of a number, and:

| Prop         | Type                | Default  | Notes                                             |
| ------------ | ------------------- | -------- | ------------------------------------------------- |
| `layout`     | `'above' \| 'bare'` | `above`  | `bare` without a label                            |
| `gripLabels` | `[string, string]`  | required | names of the low and the high grip                |
| `editLabels` | `[string, string]`  | —        | turns both values into text fields and names them |

Neither part takes `className`, `style` or `render`. A slider fills the width its parent gives it.

## Rendered attributes

`<div data-component="slider" data-layout data-size data-sliding>` with `<div data-slot="head">` (the label and the value), the track and `<div data-slot="ends">`.

The track is `<div data-slot="track" data-recipe="surface" data-level="sunken" data-surface="track" data-variant="slider">`. In `Slider` it is the `role="slider"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and `aria-valuetext`; in `SliderRange` it is a `role="group"` and each grip is a `role="slider"`. In paint order it holds:

- `data-recipe="indicator" data-variant="marks"`: one `data-slot="mark"` per step (a stepped `Slider` only);
- `data-recipe="indicator" data-variant="fill"`: a `cap` at the start, a `lane` with the `bar` (scaled) and the `cap` at the end (moved); in a range both caps stand in the lane;
- `data-recipe="indicator" data-variant="grip"`: a `lane` with one `data-slot="grip"` per value;
- `data-slot="value"` with the layout `inside`: hidden `sizer` samples of the widest values and the shown text.

The three lanes share one geometry: the grip stands at the value, and the fill reaches `--ts-shape-grip-inset` past it. A lane is a container, so its parts move in `cqi` of its length. From right to left the lane is mirrored (`scale: -1 1`).

While it is used the track carries `data-dragging` (pointer down), `data-moving` (the grip follows the pointer), `data-over` and `data-wall="start|end"` (pulled past an end); the held grip carries `data-held`.

## Behaviour

- Grab: a press within the grip changes nothing and the grip follows the pointer 1:1. A press and release without a move puts the grip where it was pressed.
- Press elsewhere: the grip flies under the pointer first and the fill catches up with it, also while the pointer moves; then both follow 1:1. A range moves the nearer grip.
- Stepped range: the grip stands on a step and flies to the next one when the pointer reaches it, never ahead of the pointer.
- A range keeps `low ≤ high`: a grip stops at the other one, and two equal values still show two grips.
- Past an end the track stretches towards the pointer, at most 2/7 of the height, and springs back when released.
- Keys: arrows step (mirrored from right to left), Page Up and Page Down step by a tenth of the range, Home and End jump to the ends. Each key commits at once.
- Typed value (`editLabel`): a click selects the bare number; Enter or leaving the field takes the nearest step inside the range; Escape and a text without a number give the old value back; a number outside the range is marked `aria-invalid` while it is typed.
- Text: a number changes in the same frame; a word (Low → Medium) fades out while the new one fades in with the swap blur. A change is a number change when the two texts differ only in digits, separators and spaces.
- Motion uses `translate` and `scale` only. The grip takes `--ts-motion-duration-lead`, the fill `--ts-motion-duration-fill`; with `sliding="off"`, with the motion `off` and under reduced motion both stand at their place in one frame and nothing stretches.

## Example

```tsx
import { Slider, SliderRange } from '@mattymroz/tessera/slider'

<Slider label="Volume" min={0} max={100} defaultValue={60} format={(value) => `${value}%`} editLabel="Volume in percent" />
<Slider aria-label="Effort" min={0} max={3} defaultValue={1} format={(value) => EFFORT[value]} />
<SliderRange label="Price" min={0} max={500} step={10} defaultValue={[150, 350]} ends={['$0', '$500']} gripLabels={['Lowest price', 'Highest price']} />
```

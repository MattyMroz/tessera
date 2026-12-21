# Progress

How much of a task is done, on a thin track: a `div` with `role="progressbar"` from Base UI (`Progress.Root`), drawn by the `progress` recipe. Import: `@mattymroz/tessera/progress`.

## Props

| Prop                            | Type                                                                    | Default   | Notes                                                                                                              |
| ------------------------------- | ----------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------ |
| `value`                         | `number \| null`                                                        | required  | from 0 to `max`; a value outside is clamped; `null` is a task of unknown length                                    |
| `max`                           | `number`                                                                | required  | the value of a finished task                                                                                       |
| `label`                         | `ReactNode`                                                             | —         | the visible name; it names the bar for a screen reader too                                                         |
| `aria-label`, `aria-labelledby` | `string`                                                                | —         | one of the two is required when there is no `label`; then the track stands alone                                   |
| `layout`                        | `'above' \| 'beside'` (the list `PROGRESS_LAYOUTS`)                     | `'above'` | only with `label`: the name and the value stand above the track, or in one line with it                            |
| `format`                        | `(value: number) => string`                                             | `String`  | the value as people read it: the text beside the name and `aria-valuetext`                                         |
| `segments`                      | `number`                                                                | `1`       | splits the track into equal pieces; a value between two pieces fills a part of one; ignored when `value` is `null` |
| `tone`                          | `'neutral' \| 'accent' \| 'danger' \| 'success' \| 'warning' \| 'info'` | —         | sets `data-tone`; without it the fill has the color of a solid button (`--ts-color-tint`)                          |
| `size`                          | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                  | inherited | sets `data-size`: the size of the text and the thickness of the track, `--ts-size-rail` (2, 3, 3, 4 and 5 px)      |

Every other `<div>` prop reaches the element. Progress takes no `className`, `style` or `render`.

## Rendered attributes

`<div role="progressbar" aria-valuemin aria-valuemax aria-valuenow aria-valuetext data-component="progress" data-recipe="progress" data-layout data-tone data-size>` with `data-slot="label"`, `data-slot="tracks"` and `data-slot="value"`. Each piece is a `data-slot="track"`; inside it a `data-slot="lane"` carries the share of the piece in `--ts-i-value` and holds a `bar` and a `cap`, or, for an unknown length, a `data-slot="light"` cuts a `data-slot="beam"` that travels with its `bar`.

## Behaviour

- The bar grows by `scale` and its round end travels by `translate`, both in `--ts-motion-duration-fill` (260 ms, 0 when motion or sliding is off). A new value costs no layout and no paint.
- The end of the fill stands at the value: 0 shows an empty track and `max` a full one.
- An unknown length moves one third of the track along it with the shared `ts-sweep`; one piece leaves as the next one enters. When motion is off, the piece stands in the middle, so it does not look like a value.
- With an unknown length there is no `aria-valuenow` and no text; the name of the bar should say what happens.
- In a right-to-left page the bar grows from the right.
- In forced colors the fill is `Highlight` and the track gets an outline.

## Overflow

In `above` a long name wraps beside the value, but never gets narrower than 12 characters: then the value stands under it, and a value wider than the bar ends with an ellipsis. In `beside` the three columns have fixed shares, so the tracks of a stack start and end together; a value wider than a fifth of the width ends with an ellipsis.

## Example

```tsx
import { Progress } from '@mattymroz/tessera/progress'

<Progress label="Uploading 12 pages" value={64} max={100} format={(value) => `${value}%`} />
<Progress label="Chapters translated" value={3} max={5} segments={5} format={(value) => `${value} of 5`} />
<Progress label="Looking for updates" value={null} max={100} />
```

# Spinner

A short wait without a measure: a turning mark in the size of an icon and the color of the text around it, drawn by the `spinner` recipe. Import: `@mattymroz/tessera/spinner`.

## Props

| Prop          | Type                                            | Default   | Notes                                                                                                   |
| ------------- | ----------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------- |
| `aria-label`  | `string`                                        | required  | what is loading; the spinner becomes a `status` with this name                                          |
| `aria-hidden` | `true`                                          | —         | replaces `aria-label` when a text beside the spinner already says it                                    |
| `variant`     | `'arc' \| 'ring'` (the list `SPINNER_VARIANTS`) | `'arc'`   | the lucide `LoaderCircle`, the same mark as in a busy button; or a quarter on a pale ring               |
| `size`        | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`          | inherited | sets `data-size`: the box of an icon at that step, 10, 12, 14, 16 and 18 px, with the stroke of an icon |

Every other `<span>` prop reaches the element. Spinner takes no `className` or `style`.

## Rendered attributes

`<span role="status" aria-label data-component="spinner" data-recipe="spinner" data-size>` with a `data-slot="turn"` around the `data-slot="mark"` that turns and, for `ring`, a `data-slot="track"` that stands. The element itself does not turn, so a tooltip can be anchored to it, and `turn` cuts the corners of the turning box, so a spinner at the edge of a scrolling panel does not make it scroll.

## Behaviour

- One shared turn, `ts-spin` in `--ts-motion-loop` (1.2 s), on the compositor. It keeps turning when motion is off or reduced: it is the only sign of waiting.
- Static otherwise: no hover, no press, no focus.
- In the icon slot of a button, a field or a menu row the spinner stands where the icon would, to the pixel.
- A button that is saving does not need a Spinner: `busy` of `Button` shows the same mark, keeps the width and blocks the action.

## Example

```tsx
import { Spinner } from '@mattymroz/tessera/spinner'

<Spinner aria-label="Loading the chapter" />
<Input aria-label="User name" end={<Spinner aria-label="Checking the name" />} />
```

# Color picker

A color as CSS text: typed, pasted, dragged on a field of saturation and brightness, taken from a palette or picked from the screen. The popup is `Popover` of Base UI, the input is `Field.Control`; the pads are own code in `components/color-picker/color-picker-drive.ts`, with the springs of the sliding engine and the keys of `Slider`. Import: `@mattymroz/tessera/color-picker`.

## Props

| Prop                    | Type                                                                | Default    | Notes                                                                                                                                                         |
| ----------------------- | ------------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `labels`                | `ColorPickerLabels`                                                 | required   | every name for a screen reader: `open`, `value`, `saturation`, `brightness`, `hue`, `opacity`, `eyedropper`, `swatches`, `format`; one object per application |
| `value`, `defaultValue` | `string`                                                            | `''`       | controlled or uncontrolled CSS color; `''` is no color                                                                                                        |
| `onValueChange`         | `(value: string) => void`                                           | —          | on every change, also while dragging                                                                                                                          |
| `onValueCommit`         | `(value: string) => void`                                           | —          | once when a drag ends, a key is pressed, a typed color is confirmed, a swatch or a notation is chosen                                                         |
| `variant`               | `'field' \| 'button' \| 'panel'` (the list `COLOR_PICKER_VARIANTS`) | `'field'`  | `field`: an input with a dot that opens the picker; `button`: the dot alone; `panel`: the picker itself, always open                                          |
| `alpha`                 | `boolean`                                                           | `false`    | adds the track of opacity; without it the opacity of a value is dropped                                                                                       |
| `formats`               | `readonly ('hex' \| 'rgb' \| 'hsl' \| 'oklch')[]`                   | all four   | notations to choose from, the first one for a new color; with one there is no switch and every color comes out in it                                          |
| `swatches`              | `readonly { value: string; label: string }[]`                       | —          | a palette under the tracks                                                                                                                                    |
| `size`                  | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                              | inherited  | size of the field, of the button or of the panel; a popup keeps the size of the page, because a small dot still needs a usable picker                         |
| `sliding`               | `'stretch' \| 'glide' \| 'bounce' \| 'off'`                         | inherited  | how the rings and the pills travel                                                                                                                            |
| `selected`              | `boolean`                                                           | —          | `button` only: the plate of a chosen swatch, when the button is one of a set                                                                                  |
| `onOpenChange`          | `(open: boolean) => void`                                           | —          | `field` and `button`: called when the picker opens and closes                                                                                                 |
| `name`, `disabled`      | `string`, `boolean`                                                 | —, `false` | the text of the color is sent under the name                                                                                                                  |
| `aria-label`            | `string`                                                            | —          | required by `button` and `panel`; a `field` can take its name from `Field`                                                                                    |

A `field` also takes `id`, `placeholder`, `required`, `readOnly`, `aria-labelledby`, `aria-describedby` and `aria-invalid`. No variant takes `className`, `style` or `render`.

## Texts

- Read: `#rgb`, `#rgba`, `#rrggbb`, `#rrggbbaa` (also without `#`), `rgb()`, `rgba()`, `hsl()`, `hsla()` and `oklch()`, with spaces or commas, percentages, `deg`, `rad`, `grad`, `turn` and `none`.
- Written: `#3b82f6`, `rgb(59 130 246)`, `hsl(217.2 91.2% 59.8%)`, `oklch(62.31% 0.188 259.81)`; opacity as `#3b82f680` or after a slash. Every notation keeps the color: back in hex, `rgb` and `hsl` are exact and `oklch` is within one step of a channel.
- The picker works in sRGB. An `oklch` color outside of it keeps its lightness and hue and loses the chroma that does not fit.
- The notation is a part of the value, not a separate state: a typed `rgb()` switches the picker to `rgb`, and choosing `hsl` writes the same color again. A swatch and the eyedropper keep the current notation.
- A text that is a color for the browser but not on the list, such as `rebeccapurple`, is shown as it is, and the pads start from white.

## Rendered attributes

`<div data-component="color-picker" data-recipe="color-picker" data-variant="field|button|panel" data-size>`. The field is `<div data-slot="field" data-recipe="control" data-variant="field">` with the dot in a `data-slot="button"`, the `<input data-slot="input" dir="ltr">` and the eyedropper. The dot is `data-recipe="color-picker" data-variant="chip"`, with `data-clear` while a checkerboard shows through.

The panel holds the pads, each a `role="slider"` with `data-slot="area"` or `data-slot="track" data-track="hue|alpha"`. In a pad: `data-slot="paint"` (the constant gradients), `data-slot="lane"` (the room of the ring), `data-slot="thumb"` (moved) and `data-slot="ring"` (seen). While it is used a pad carries `data-dragging`, `data-moving`, and past an end `data-over` and `data-wall`.

## Behaviour

- Drag: the ring follows the pointer 1:1, and a grab beside its centre does not move it. A press elsewhere sends the ring there on the springs of the sliding engine, also while the pointer moves on. Past an end a track stretches like a `Slider` and springs back.
- While dragging React does not render: a script moves the ring and writes the color, the text and the names. The two gradients of the field stay as they are; a change of hue repaints one flat color under them.
- A color from the text, the palette or the screen sends every ring to its new place. Gray and black keep the last hue, so the ring of the hue stays where it was.
- Typing changes the dot at once and the value on Enter or on leaving. A pasted color is taken at once. Escape brings back the color from before typing; a text that is not a color changes nothing. An emptied field has no color; an emptied text inside the picker brings back the last one.
- The eyedropper is offered only where the browser has `EyeDropper` (Chromium).
- The colors are painted as they are in both modes and in forced colors. From right to left the pads are mirrored.

## Keyboard

Left and right move the saturation, up and down the brightness, by 1 %; on a track any arrow moves by one degree or one percent. Shift makes ten steps, Page Up and Page Down a tenth of the range, Home and End go to the ends. The popup opens with the focus on the field of color; Escape closes it and gives the focus back.

## Overflow

A field is never wider than its parent; a long text ends with an ellipsis. The panel is as wide as four buttons with a short label or as its switch of notations, never wider than its parent; the palette wraps. In a window that is too low the popup scrolls.

## Example

```tsx
import { ColorPicker, type ColorPickerLabels } from '@mattymroz/tessera/color-picker'

const LABELS: ColorPickerLabels = {
  open: 'Open the color picker',
  value: 'Color value',
  saturation: 'Saturation',
  brightness: 'Brightness',
  hue: 'Hue',
  opacity: 'Opacity',
  eyedropper: 'Pick a color from the screen',
  swatches: 'Palette',
  format: 'Notation',
}

<Field>
  <FieldLabel>Fill</FieldLabel>
  <ColorPicker labels={LABELS} value={fill} onValueChange={setFill} alpha swatches={PALETTE} />
</Field>
<ColorPicker variant="button" aria-label="Your own accent" labels={LABELS} formats={['hex']} value={accent} onValueChange={setAccent} />
```

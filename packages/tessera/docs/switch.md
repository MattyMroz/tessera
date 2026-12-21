# Switch

An on and off switch on the Base UI `Switch`. The track is the `track` part of the `control` recipe and the thumb is the pill of the `indicator` recipe, moved by the sliding engine of the library (`sliding/pill.ts`). Import: `@mattymroz/tessera/switch`.

## Props

| Prop                           | Type                                   | Default   | Notes                                  |
| ------------------------------ | -------------------------------------- | --------- | -------------------------------------- |
| `size`                         | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | inherited | track height = height × 6/7 (14–31 px) |
| `checked`, `defaultChecked`    | `boolean`                              | —         | controlled or uncontrolled state       |
| `onCheckedChange`              | `(checked, details) => void`           | —         |                                        |
| `children`                     | `ReactNode`                            | —         | label beside the track                 |
| `name`, `value`, `disabled`, … | from Base UI                           | —         | every other prop of `Switch.Root`      |

A switch needs a name: `children`, a `FieldLabel` of its `Field` or `aria-label`. Switch takes no `className`, `style` or `render`.

## Rendered attributes

`<span role="switch" aria-checked data-recipe="control" data-slot="track" data-focus="outer">` with the thumb `<span data-recipe="indicator" data-variant="thumb" data-on>` (`<span data-slot="body">` with `frame > fill` inside) and two `<span data-slot="spot">` that mark the off and on places of the thumb, and the hidden `<input>` of Base UI. With `children` the track and `<span data-recipe="text" data-variant="label">` sit in `<label data-component="switch" data-slot="choice">`; without `children` the track sits in `<span data-component="switch" data-slot="choice">`. The wrapper has `contain: layout`, so the hidden input of Base UI (`position: fixed` without `name`) makes no compositor layer.

## Behaviour

- Geometry: track = height × 6/7 (at least 24 px on touch), inset = round(track / 8), thumb = track − 2 × inset, width = track + thumb; every value on whole pixels.
- Look: off is a 12 % base of the ink without a border, on is filled with the tint and its glow; hover and press step the plate on the `state` ladder and the hover fades out in the hover-out time; the thumb is white with a shadow (`--ts-color-thumb`) in both states and both modes, as in iOS.
- Label: half the box from the track (`--ts-size-label-gap`), centred on it; a click on the label presses and toggles the track.
- Press: the thumb stretches by a quarter of its width (`--ts-size-thumb-stretch`) away from the wall it stands at. It is one shape at every screen scale: the frame clips a fill that is longer than it, both only move (`translate`), so there is no join to open. The track does not scale.
- Toggle: the thumb slides to the other place like the pill of a toggle group: the front edge in 200 ms, the back edge in 420 ms (`data-sliding` chooses another way), the same both ways, with compositor properties only.
- With `motion: off` and reduced motion the thumb stands at its place in one frame and does not stretch on a press: the stretch is multiplied by `--ts-motion-press-stretch` of the `motion` pillar (1 with motion, 0 without; owner decision 04.11).

## Example

```tsx
<Field>
  <FieldLabel>Transparency</FieldLabel>
  <Switch defaultChecked />
</Field>
```

# Swatch

One color out of a short set, on the Base UI `RadioGroup` and `Radio`, with the sliding pill of the library behind the chosen color. Import: `@mattymroz/tessera/swatch`.

## Props

`SwatchGroup`:

| Prop                    | Type                                         | Default   | Notes                                                                |
| ----------------------- | -------------------------------------------- | --------- | -------------------------------------------------------------------- |
| `aria-label`            | `string`                                     | required  | name of the group                                                    |
| `value`, `defaultValue` | `string`                                     | —         | controlled or starting choice; without both nothing is chosen        |
| `onValueChange`         | `(value: string) => void`                    | —         | called with the new choice                                           |
| `shape`                 | `'round' \| 'square'` (list `SWATCH_SHAPES`) | `'round'` | a circle, or a tile with the corner of a checkbox                    |
| `size`                  | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`       | inherited | the cell is as tall as a control, the color as big as the icon in it |
| `sliding`               | `'stretch' \| 'glide' \| 'bounce' \| 'off'`  | inherited | sets `data-sliding` on the group                                     |

`Swatch`: `value`, `color` (any CSS color), `aria-label` (the name of the color), `disabled`.

Neither part takes `className` or `style`. `color` is the one value of the library that comes from outside: it goes through the instance key `--ts-i-color`.

## Rendered attributes

`<div role="radiogroup" data-component="swatch" data-shape>` with two pills (`data-variant="hover"` and `data-variant="active"`) and one `<span role="radio" aria-checked data-recipe="control" data-variant="ghost" data-focus="inset">` per color. Inside: `<span data-slot="icon"><span data-recipe="swatch"></span></span>`.

## Behaviour

- The active pill slides to the chosen color like in `ToggleGroup`; the hover pill follows the pointer. When the set wraps, the pill goes to another row on both axes at once.
- The group wraps to the width of its parent. There is no gap between the cells, so there is no dead spot between two colors.
- The color is painted as given, in both modes and in forced colors (`forced-color-adjust: none`), because here the color is the content.
- The names of the accents and their colors are in `@mattymroz/tessera/theme/accents` (`ACCENT_COLORS`), written by the color generator.

## Example

```tsx
import { Swatch, SwatchGroup } from '@mattymroz/tessera/swatch'

<SwatchGroup aria-label="Color of the label" defaultValue="sky" onValueChange={setColor}>
  <Swatch value="red" color="#ef4444" aria-label="Red" />
  <Swatch value="sky" color="#0ea5e9" aria-label="Sky" />
</SwatchGroup>
```

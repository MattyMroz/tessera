# Meter

How much of a known amount is taken: a `div` with `role="meter"` from Base UI (`Meter.Root`), drawn by the `meter` recipe. The same module has `LevelField`, a level set with a minus and a plus. Import: `@mattymroz/tessera/meter`.

Progress and Meter look apart on purpose. Progress tells how far a task is and ends; its fill is a line on a track. Meter tells how much of a capacity is taken and never ends; its bar is two tiles, the taken one and the free one.

## Props

`Meter`:

| Prop                            | Type                                                                    | Default                   | Notes                                                                                                |
| ------------------------------- | ----------------------------------------------------------------------- | ------------------------- | ---------------------------------------------------------------------------------------------------- |
| `value`                         | `number`                                                                | —                         | required without `parts`; a value above `max` fills the bar and keeps its number                     |
| `parts`                         | `{ label: string; value: number; tone?: Tone }[]`                       | —                         | what adds up to the value; each one is a tile and a name in the legend; unique labels                |
| `max`                           | `number`                                                                | required                  | the whole amount                                                                                     |
| `min`                           | `number`                                                                | `0`                       | start of the scale; only with `value`                                                                |
| `label`                         | `ReactNode`                                                             | —                         | the visible name; it names the meter for a screen reader too                                         |
| `aria-label`, `aria-labelledby` | `string`                                                                | —                         | one of the two is required when there is no `label`; then the bar stands alone                       |
| `layout`                        | `'above' \| 'inside'` (the list `METER_LAYOUTS`)                        | `'above'`                 | only with `label`: the texts over the bar, or inside a bar as tall as a button                       |
| `levels`                        | `{ from: number; label: string; tone?: Tone }[]`                        | —                         | only with `label`: the highest level reached gives the word beside the name and the color of the bar |
| `format`                        | `(value: number) => string`                                             | `String`                  | an amount as people read it, for the value, the end of the scale and the legend                      |
| `summary`                       | `(value: string, max: string) => string`                                | `` `${value} / ${max}` `` | the text at the end of the line; with the word of the level it is `aria-valuetext`                   |
| `tone`                          | `'neutral' \| 'accent' \| 'danger' \| 'success' \| 'warning' \| 'info'` | —                         | color of the taken part; without it the color of a solid button; a level with a tone wins            |
| `size`                          | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                  | inherited                 | the texts and the height of the bar, `--ts-size-grip` (8, 10, 12, 14 and 18 px)                      |

`LevelField`:

| Prop                            | Type                           | Default   | Notes                                                    |
| ------------------------------- | ------------------------------ | --------- | -------------------------------------------------------- |
| `aria-label`, `aria-labelledby` | `string`                       | —         | one of the two is required                               |
| `bars`                          | `number`                       | required  | the most bars; up to 8 stay readable                     |
| `steps`                         | `number`                       | `4`       | steps in one bar                                         |
| `value`, `defaultValue`         | `number`                       | `0`       | the level in steps, from 0 to `bars × steps`             |
| `onValueChange`                 | `(value: number) => void`      | —         | every step, also while a button is held                  |
| `onValueCommit`                 | `(value: number) => void`      | —         | once, when the button is let go or a key is pressed      |
| `stepLabels`                    | `[less: string, more: string]` | required  | names of the buttons                                     |
| `format`                        | `(value: number) => string`    | required  | `aria-valuetext` of the level                            |
| `name`                          | `string`                       | —         | adds a hidden input for a form                           |
| `disabled`                      | `boolean`                      | `false`   |                                                          |
| `size`, `sliding`               | the axes of the theme          | inherited | with `sliding="off"` a new number of bars stands at once |

Every other `<div>` prop reaches the element. Neither part takes `className` or `style`.

## Rendered attributes

- `<div data-component="meter" data-recipe="meter" data-variant="above|inside|bare" data-meter={tone} data-size>` with `<div role="meter" data-slot="gauge">` and, for parts, a `data-slot="legend"` outside of it, because the children of a meter are hidden from a screen reader.
- The bar is a `data-slot="track"` with `used` and `free`, or with one `part` per entry and a `rest`. `data-meter` is the tone of a part or its shade, `1` to `4`.
- A level field is `<div data-variant="level">` with two buttons (out of the tab order) and `<span role="slider" data-slot="lane">`. A bar is `cell > frame > fill > bar`, the window with a longer fill known from the pill (`src/sliding/`).

## Behaviour

- A new value moves both tiles by `translate` in `--ts-motion-duration-fill`; no layout and no paint in between. New parts stand at once.
- Pointing at a part or at its name fades the other parts and slides the highlight of the legend to the name. Nothing is lost without a pointer: every name and value is text.
- When a level field passes the end of its last bar, the bars get narrower together and a new one grows from the end: every edge travels on one spring for `--ts-motion-duration-climb`, taken over in flight. A step inside a bar moves only its fill.
- A button steps when it is pressed; held, it goes on after 400 ms every 80 ms. A finger steps when it is lifted, so scrolling past a button changes nothing.
- The whole row of bars gives way with the button.
- In forced colors the taken part is `Highlight` and the bar gets an outline; parts keep their shades.

## Overflow

A long name wraps beside the value and never gets narrower than 12 characters; the word of a level goes under the name when it does not fit beside it. The legend wraps; a long name in it ends with an ellipsis. With the texts inside, every text ends with an ellipsis.

## Example

```tsx
import { LevelField, Meter } from '@mattymroz/tessera/meter'

<Meter label="Storage" value={12.4} max={15} format={(value) => `${value} GB`} />
<Meter
  label="Storage"
  max={15}
  parts={[
    { label: 'Pages', value: 6.2 },
    { label: 'Fonts and models', value: 3.4 },
  ]}
/>
<LevelField aria-label="Energy" bars={8} stepLabels={['Less energy', 'More energy']} format={(value) => `${value / 4} cells`} />
```

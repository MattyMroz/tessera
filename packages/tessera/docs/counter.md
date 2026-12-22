# Counter

A number whose digits roll when it changes. Only the digits that changed move. Import: `@mattymroz/tessera/counter`.

## Props

Takes every native `<span>` prop except `className` and `style`, and:

| Prop     | Type                        | Default  | Notes                                              |
| -------- | --------------------------- | -------- | -------------------------------------------------- |
| `value`  | `number`                    | required | the number                                         |
| `format` | `(value: number) => string` | `String` | writes the number, for example `Intl.NumberFormat` |

## Rendered attributes

`<span data-component="counter" data-recipe="counter">` with the whole number in `data-slot="text"`, unseen but read and copied, and the drawn digits in `data-slot="digits"`, hidden from a screen reader.

## Behaviour

- Digits are lined up from the end, so `99` and `100` share their last two places. A place whose digit changed rolls up when the number grows and down when it falls, for `--ts-motion-duration-choice`.
- Signs, separators and units change without a roll. A new place appears at once.
- Two changes closer than a quarter of a second change the number without a roll, so a fast value stays readable.
- The first render does not move. Without motion nothing rolls.
- It takes size, weight and color from the text around it, with digits of one width.
- It does not announce changes. Put it in a region with `aria-live` when a change has to be heard.

## Overflow

The number stays in one line. Shorten a long one in `format`, for example with `notation: 'compact'`.

## Example

```tsx
import { Counter } from '@mattymroz/tessera/counter'

<Counter value={pages} format={(value) => value.toLocaleString('en')} />
```

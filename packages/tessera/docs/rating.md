# Rating

A number of stars: a `div` with `role="radiogroup"` from Base UI (`RadioGroup` and `Radio`), or an image with a name when it is only read. Drawn by the `rating` recipe. Import: `@mattymroz/tessera/rating`.

## Props

| Prop                            | Type                                       | Default   | Notes                                                                                                 |
| ------------------------------- | ------------------------------------------ | --------- | ----------------------------------------------------------------------------------------------------- |
| `valueLabel`                    | `(value: number, count: number) => string` | required  | the value in words, `4 of 5 stars`; the name of every star and of a rating that is only read          |
| `aria-label`, `aria-labelledby` | `string`                                   | —         | what is rated; not needed inside a `Field` with a `FieldLabel`                                        |
| `value`, `defaultValue`         | `number \| null`                           | `null`    | `null` is not rated; a fraction such as `4.3` makes sense only with `readOnly`                        |
| `onValueChange`                 | `(value: number \| null) => void`          | —         | on a click, a lifted finger or a key; never while pointing                                            |
| `count`                         | `number`                                   | `5`       | number of stars; up to 7 fit a phone, more go to a second row                                         |
| `halves`                        | `boolean`                                  | `false`   | the first half of a star is a value of its own                                                        |
| `clearable`                     | `boolean`                                  | `false`   | a click on the chosen star, Backspace or Delete takes the rating back                                 |
| `readOnly`                      | `boolean`                                  | `false`   | an image: no tab stop, no pointer, any fraction                                                       |
| `variant`                       | `'plain' \| 'tiles'` (`RATING_VARIANTS`)   | `'plain'` | stars alone, or every star on a tile of a joined row                                                  |
| `words`                         | `string[]`                                 | —         | a word per whole value, from 0 to `count`; shown after the stars and read from `valueLabel`, not here |
| `icon`                          | `ReactNode`                                | a star    | one lucide icon; the recipe fills it                                                                  |
| `name`, `form`, `required`      | `string`, `string`, `boolean`              | —         | as in `RadioGroup`                                                                                    |
| `disabled`                      | `boolean`                                  | `false`   | also from a disabled `Field`                                                                          |
| `size`                          | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`     | inherited | a star has the height of a button of the same size around it                                          |

Every other `<div>` prop reaches the element. It takes no `className` and no `style`.

## Rendered attributes

- `<div data-component="rating" data-recipe="rating" data-variant data-size>` with `<span data-slot="stars">` and, with `words`, `<span data-slot="words">`.
- A star is `<span data-slot="star" data-on>`: a `glyph` with the layers `empty`, `kept` (the chosen value while a lower one is pointed at) and `full`, and one or two `hit` areas, the radios. Each layer is cut at `--ts-i-value`. A radio carries `data-press`, the mark of a part that draws its own press: `src/behavior/press.ts` sets `data-pressing` on it, and the recipe squeezes the stars.

## Behaviour

- Pointing shows the value at once; leaving brings the chosen one back. While a lower value is shown, the stars above it stay visible in gray, so nobody loses the old answer.
- The hit areas touch, so there is no dead gap between two stars.
- Pressing makes the stars smaller; letting go brings them back one after another, 50 ms apart. Without motion they stand still.
- A finger can slide over the stars and choose where it is lifted. Moving it up or down scrolls the page and changes nothing.
- The word has the room of the longest one from the start, so the row never changes width.
- The first and the last star have no room outside them, so the first star lines up with the text above it and nothing reaches past the element.
- In forced colors an empty star is an outline and a full one is `Highlight`.

## Keyboard

Tab reaches the group once. The arrows choose the next and the previous value and go around the ends; in right-to-left text ArrowLeft goes up. Home and End choose the lowest and the highest value, a digit chooses that many stars.

## Overflow

A long word wraps and goes under the stars when it does not fit beside them. A row of stars wider than its container wraps.

## Example

```tsx
import { Rating } from '@mattymroz/tessera/rating'

<Rating aria-label="Translation" defaultValue={3} valueLabel={(value, count) => `${value} of ${count} stars`} />
<Rating readOnly value={4.3} valueLabel={(value, count) => `${value} of ${count} stars`} />
```

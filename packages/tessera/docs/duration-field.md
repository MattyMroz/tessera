# Duration field

A field for how long something takes, in hours and minutes or any other units. Every unit is a small number of its own (`spinbutton`), and together they are one value in seconds. The typing comes from `DateField`, the held buttons from `NumberField`. Import: `@mattymroz/tessera/duration-field`.

## Props

| Prop                      | Type                                                        | Default                        | Notes                                                                                               |
| ------------------------- | ----------------------------------------------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------- |
| `locale`                  | `string`                                                    | required                       | language of the signs and the names of the units; the browser writes them (`Intl`)                  |
| `value`, `defaultValue`   | `number`                                                    | `min` or `0`                   | controlled or starting length in seconds                                                            |
| `onValueChange`           | `(seconds: number) => void`                                 | —                              | the whole length after every change                                                                 |
| `units`                   | `readonly ('day' \| 'hour' \| 'minute' \| 'second')[]`      | `['hour', 'minute']`           | the parts of the field, always from the biggest one; the biggest one takes everything above it      |
| `min`, `max`              | `number`                                                    | `0` and 99 of the biggest unit | shortest and longest length in seconds                                                              |
| `variant`                 | `'field' \| 'stepper'` (the list `DURATION_FIELD_VARIANTS`) | `'field'`                      | `stepper`: minus and plus at the ends of the field                                                  |
| `stepLabels`              | `readonly [less: string, more: string]`                     | —                              | names of the two buttons; required with `stepper`, not allowed without it                           |
| `step`                    | `number`                                                    | `5`                            | how many of the smallest unit one press adds; only with `stepper`                                   |
| `presets`, `presetsLabel` | `readonly number[]`, `string`                               | —                              | ready lengths in seconds in a `ToggleGroup` under the field, and the name of the group; always both |
| `size`                    | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                      | inherited                      | sets `data-size`; the ready lengths are one size smaller                                            |

It also takes `id`, `name`, `required`, `readOnly`, `disabled`, `aria-label`, `aria-labelledby`, `aria-describedby` and `aria-invalid`. Outside of a `Field` it needs `aria-label`. DurationField takes no `className`, `style` or `render`.

## Rendered attributes

`<div data-component="duration-field" data-recipe="duration-field" data-variant data-size>` with `<div role="group" data-slot="field" data-recipe="control">` inside. Every unit is a `data-slot="pair"`: `<input role="spinbutton" aria-valuetext="30 minutes">` in a `data-slot="part"`, and its sign in a `data-slot="unit"`. A hidden `<input data-duration-field="value">` gives the seconds to a form.

## Behaviour

- Digits write the chosen part. When no other digit fits, the focus goes to the next part, so 1, 30 writes one hour and thirty minutes. The smaller units always have two digits and the units do not move while the numbers change.
- Arrow up and Arrow down change the whole length by one unit of the chosen part: 1 h 59 m and one more minute is 2 h 00 m. Page up and Page down change it by 15 minutes or seconds, 6 hours or 7 days. Home and End give the shortest and the longest length.
- Arrow left and Arrow right go to the part beside. Backspace clears a part; on zero it goes back to the one before.
- The buttons change at once; a held button repeats after 400 ms every 60 ms, with Shift ten times faster. They do not take the focus and stop at the ends.
- While typing a length may be shorter than `min`; it becomes `min` after leaving the field. It can never be longer than `max`.
- Copying gives the whole length as a text. Pasting reads `1:30`, `1h30`, `1 h 30 min`, and `90` as 90 of the smallest unit.
- There is no empty state: no time is zero.

## Overflow

The parts stay whole. In a place that is too narrow for them they scroll inside the field, and the ready lengths end with an ellipsis.

## Example

```tsx
import { DurationField } from '@mattymroz/tessera/duration-field'

<DurationField aria-label="Length" locale="en" value={seconds} onValueChange={setSeconds} />
<DurationField variant="stepper" stepLabels={['15 minutes less', '15 minutes more']} step={15} aria-label="Length" locale="en" min={900} max={10800} />
<DurationField aria-label="Break" locale="en" units={['minute', 'second']} presetsLabel="Usual breaks" presets={[60, 300, 600]} />
```

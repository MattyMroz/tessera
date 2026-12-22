# Number field

An exact number that is dragged sideways, typed, or changed with the arrows. The input is `Field.Control` of Base UI, so a `Field` names it and marks it invalid; the drag is own code in `components/number-field/number-field-scrub.ts`. Import: `@mattymroz/tessera/number-field`.

## Props

| Prop                    | Type                                                                                           | Default      | Notes                                                                                                                                                                        |
| ----------------------- | ---------------------------------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`, `defaultValue` | `number`                                                                                       | `min` or `0` | controlled or uncontrolled value                                                                                                                                             |
| `onValueChange`         | `(value: number) => void`                                                                      | —            | on every change, also while dragging and while a button is held                                                                                                              |
| `onValueCommit`         | `(value: number) => void`                                                                      | —            | once when a drag or a held button ends, a typed number is confirmed or a key is pressed                                                                                      |
| `min`, `max`            | `number`                                                                                       | —            | ends of the range; without them the number has no end                                                                                                                        |
| `step`                  | `number`                                                                                       | `1`          | distance between two values, counted from `min`; its decimals are the decimals shown                                                                                         |
| `start`                 | `ReactNode`                                                                                    | —            | before the number: an icon, a letter in a column as wide as an icon, or a short word                                                                                         |
| `unit`                  | `string`                                                                                       | —            | after the number; a word and a currency keep a gap, a sign such as `%` and `°` stands next to the digit                                                                      |
| `variant`               | `'field' \| 'inline' \| 'stepper' \| 'arrows' \| 'counter'` (the list `NUMBER_FIELD_VARIANTS`) | `'field'`    | `inline`: text with a plate only under the pointer; `stepper`: minus and plus inside the field; `arrows`: two arrows at the end; `counter`: a big number between two buttons |
| `stepLabels`            | `readonly [less: string, more: string]`                                                        | —            | names of the two buttons; required with `stepper`, `arrows` and `counter`, not allowed without them                                                                          |
| `align`                 | `'start' \| 'end'`                                                                             | `'start'`    | side of the number in a field wider than its content                                                                                                                         |
| `fill`                  | `boolean`                                                                                      | `false`      | fills the field up to the value; needs `min` and `max`, not allowed with buttons                                                                                             |
| `size`                  | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                                         | inherited    | sets `data-size`                                                                                                                                                             |

Every other `<input>` prop reaches the input, also `name`, `disabled`, `readOnly` and `aria-label`; `type`, `role`, `inputMode` and `onChange` belong to the field. NumberField takes no `className`, `style` or `render`.

## Rendered attributes

`<div data-component="number-field" data-recipe="number-field" data-variant data-align data-size>` with `<div data-slot="field" data-recipe="control" data-variant="field|inline" data-focus="outer">`. In the field, in this order: `data-slot="icon"`, `data-slot="letter"` or `data-slot="word"`, then `data-slot="fill"`, the `<input data-slot="input" role="spinbutton">` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax` and `aria-valuetext` (the number with its unit), and `data-slot="unit"`.

A button is `<button data-slot="step" data-step="-1|1" data-recipe="control" tabindex="-1">`: inside the field in `stepper`, in `data-slot="arrows"` in `arrows`, beside the field in `counter`.

While dragged the field carries `data-pressing`; the root carries `data-over` and `data-wall="left|right"` when it is pulled past an end.

## Behaviour

- Drag: one pixel is one step, with Shift ten. A range shorter than the field spreads over its width, so a pixel is less than a step. With `fill` the edge of the fill stays under the pointer. Dragging does not focus the field.
- Click: focuses the field and selects the number. Enter confirms, leaving the field confirms, Escape brings back the number from before the edit. A text without a number changes nothing. A comma is a decimal point.
- Escape during a drag brings back the number from before it.
- Arrow up and Arrow down change by one step, with Shift by ten; Page Up and Page Down by ten. Each key commits at once.
- Buttons: a press changes at once, and after 400 ms a held button repeats every 60 ms; Shift makes ten steps. They do not take the focus. At an end the button is `aria-disabled` and dimmed. A click without a pointer (a screen reader) makes one step.
- Past an end the field stretches towards the pointer by at most 2/7 of its height and springs back when released.
- Width: the input holds the longest number of the range (at least 4 characters, 5 without a range), so the field does not change its width while the number changes. In `inline` the width follows the number and the unit stays in place.
- With the motion `off` and under reduced motion nothing stretches and the fill stands at its place in one frame.
- On a touch screen a sideways drag scrubs and a vertical one scrolls the page. The two arrows of `arrows` stand side by side there, each at least 24 px.

## Overflow

A field is never wider than its parent. When the texts do not fit, the letter, the number and the unit all end with an ellipsis on one line; the buttons keep their size.

## Example

```tsx
import { NumberField } from '@mattymroz/tessera/number-field'

<NumberField aria-label="Width" start="W" unit="px" min={1} value={width} onValueChange={setWidth} />
<NumberField aria-label="Opacity" unit="%" min={0} max={100} fill defaultValue={80} />
<NumberField variant="stepper" stepLabels={['Fewer copies', 'More copies']} aria-label="Copies" min={1} max={99} defaultValue={1} />
```

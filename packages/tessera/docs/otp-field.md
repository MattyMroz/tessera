# One-time code

A code typed digit by digit into its own cells, on the Base UI `OTPField`. Import: `@mattymroz/tessera/otp-field`.

## Props

| Prop                               | Type                                                 | Default           | Notes                                                                                                                 |
| ---------------------------------- | ---------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------- |
| `cellLabel`                        | `(place: number, length: number) => string`          | —                 | the name of every cell after the first, for a screen reader; required                                                 |
| `length`                           | `number`                                             | `6`               | how many cells                                                                                                        |
| `value`, `defaultValue`            | `string`                                             | —                 | controlled or starting code                                                                                           |
| `onValueChange`                    | `(value: string, details) => void`                   | —                 | the new code                                                                                                          |
| `onValueComplete`                  | `(value: string, details) => void`                   | —                 | the last cell has been filled, or a whole code has been pasted                                                        |
| `variant`                          | `'cells' \| 'field'` (the list `OTP_FIELD_VARIANTS`) | `'cells'`         | `cells`: every digit on its own plate; `field`: one plate for all, or one for each group                              |
| `groups`                           | `readonly number[]`                                  | —                 | cells in each group, with a dash between the groups, for example `[3, 3]`; the cells left over make the last group    |
| `mask`                             | `boolean`                                            | `false`           | a dot instead of every character                                                                                      |
| `status`                           | `'checking' \| 'verified'` (`OTP_FIELD_STATUSES`)    | —                 | `checking`: the digits breathe in a wave; `verified`: they turn into checks one after another; both make it read only |
| `size`                             | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`               | inherited         | a cell is as tall as an `Input` of the same size                                                                      |
| `sliding`                          | `'stretch' \| 'glide' \| 'bounce' \| 'off'`          | inherited         | how the fill of the active cell travels                                                                               |
| `validationType`                   | `'numeric' \| 'alpha' \| 'alphanumeric' \| 'none'`   | `'numeric'`       | the characters it takes                                                                                               |
| `normalizeValue`                   | `(value: string) => string`                          | —                 | changes what was typed, for example to capitals                                                                       |
| `aria-label`, `aria-labelledby`    | `string`                                             | —                 | the name of the code and of the first cell; inside a `Field` its label names both                                     |
| `autoComplete`                     | `string`                                             | `'one-time-code'` | on the first cell                                                                                                     |
| `autoSubmit`                       | `boolean`                                            | `false`           | submits the form when the code is complete                                                                            |
| `name`, `form`                     | `string`                                             | —                 | as in a native field; the form gets one value                                                                         |
| `required`, `disabled`, `readOnly` | `boolean`                                            | `false`           |                                                                                                                       |

It takes no `className`, `style`, `render` or `dir`.

## Rendered attributes

`<div role="group" dir="ltr" data-component="otp-field" data-recipe="otp-field" data-variant data-status>` with one pill, then `<span data-slot="part">` for each group and `<span data-slot="dash">` between them. A cell is `<span data-slot="cell" data-filled>` with the `<input data-slot="input">` over its whole area, the drawn character (`digit`) and the check (`tick`); in `cells` it is also a `control` with the look of a field. The text of the input itself is transparent. Base UI adds one hidden input with the whole code for the form.

## Behaviour

- Typing moves to the next cell, Backspace takes the last character back and moves with it. A click past the first empty cell goes to that cell. A pasted code fills the cells from the current one; spaces are dropped.
- The first cell has `autocomplete="one-time-code"`, so a phone offers the code from a message.
- An empty cell shows a dash. The dash of the active cell is dark and there is no caret.
- The fill of the active cell slides to the next one with the quick springs of a hover pill; the first edge leads and the second one catches up. It hides while there is a `status`.
- Focus: the quiet ring of a field, around the cell in `cells` and around the group in `field`.
- An error comes from `Field` (`invalid`): the red edge of a field and one short shake, only when the error appears.
- Say the result in words too, in a text with `role="status"`; the look of `status` says nothing to a screen reader.
- The code always runs from left to right, also with `dir="rtl"` around it.
- With motion off or reduced nothing moves and nothing breathes; a code that is being checked is gray.
- In forced colors the dashes, the dots and the active cell take system colors.

## Overflow

The cells keep the size of a field and get narrower only when there is no room for all of them.

## Example

```tsx
import { OtpField } from '@mattymroz/tessera/otp-field'

<Field invalid={wrong}>
  <FieldLabel>Code from the message</FieldLabel>
  <OtpField
    groups={[3, 3]}
    cellLabel={(place, length) => `Digit ${place} of ${length}`}
    value={code}
    onValueChange={setCode}
    onValueComplete={check}
    status={status}
  />
  <FieldError match={wrong}>This is not the code. Type it again.</FieldError>
</Field>
```

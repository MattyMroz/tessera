# Password field

A hidden text that can be looked at. It is `Input` with the behaviour of `PasswordField` from Base UI (1.10, preview) and a sign for Caps Lock. Import: `@mattymroz/tessera/password-field`.

## Props

| Prop                                              | Type                                                             | Default              | Notes                                                                                                                                                    |
| ------------------------------------------------- | ---------------------------------------------------------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `showLabel`                                       | `string`                                                         | required             | the name of the button, such as "Show the password"; it stays the same when the password shows, because a screen reader hears that the button is pressed |
| `capsLockLabel`                                   | `string`                                                         | required             | what a screen reader hears when Caps Lock is on; also the browser tooltip of the sign                                                                    |
| `variant`                                         | `'eye' \| 'word' \| 'hold'` (the list `PASSWORD_FIELD_VARIANTS`) | `'eye'`              | `eye`: an icon that stays on; `word`: `showLabel` and `hideLabel` as text; `hold`: the password shows only while the eye is held                         |
| `hideLabel`                                       | `string`                                                         | —                    | the second word of `variant="word"`; required there and not allowed elsewhere                                                                            |
| `value`, `defaultValue`                           | `string`                                                         | `''`                 | controlled or starting text                                                                                                                              |
| `onValueChange`                                   | `(value: string) => void`                                        | —                    | the text after every change                                                                                                                              |
| `revealed`, `defaultRevealed`, `onRevealedChange` | `boolean`, `boolean`, `(revealed: boolean) => void`              | `false`              | whether the text shows                                                                                                                                   |
| `autoComplete`                                    | `string`                                                         | `'current-password'` | `'new-password'` on a sign-up or a change of the password, so a password manager offers a new one                                                        |
| `start`                                           | `ReactNode`                                                      | —                    | an icon before the text                                                                                                                                  |
| `size`                                            | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                           | inherited            | sets `data-size`; the eye and the sign follow it                                                                                                         |
| `disabled`                                        | `boolean`                                                        | `false`              | turns off the text and the button                                                                                                                        |

Every other prop of `Input` reaches the `<input>`. PasswordField takes no `className`, `style` or `render`.

## Rendered attributes

The `control` of `Input` and nothing around it. The `<input data-password-field="input">` is `type="password"`, or `type="text"` while the text shows. The end slot holds a hidden `role="status"`, the sign of Caps Lock (`Kbd` with `data-password-field="caps"`, `data-on`) and the button (`data-password-field="eye"` or `"word"`).

## Behaviour

- A press on the eye keeps the focus, the caret and the selection in the text. From the keyboard the button is the next stop after the text.
- While the text shows, `autocomplete` is off, so the browser does not keep the password among the words it suggests. Sending the form hides the text again. A field that starts revealed is still known to the browser as a password. All of this comes from Base UI; so does hiding the eye that Edge adds on its own.
- Caps Lock: the sign, a key cap, appears beside the eye while the field has the focus and Caps Lock is on. Its place is always free, so nothing moves. The state is read from every key and click in the field; the browser tells it no earlier.
- `variant="word"` keeps the room of the longer word.
- `variant="hold"` shows the text while the pointer, Space or Enter is held, and hides it when the button is let go or loses the focus. A screen reader, which cannot hold, switches it with a click.
- The icon of a password manager stands at the end of the `<input>`, which ends before the sign and the eye, so they never cover each other. For a secret that is not a password, such as an API key, pass `autoComplete="off"` with `data-1p-ignore`, `data-bwignore` and `data-lpignore="true"`, and the managers leave the field alone.
- The dots are drawn one pixel higher than the font puts them, in line with the middle of the eye.
- How strong a password is belongs to the app: it knows its rules. `Meter` with `levels` shows the answer.

## Overflow

A long password ends with an ellipsis before the sign. The field is never wider than its parent.

## Example

```tsx
import { Field, FieldLabel } from '@mattymroz/tessera/field'
import { PasswordField } from '@mattymroz/tessera/password-field'

<Field>
  <FieldLabel>New password</FieldLabel>
  <PasswordField showLabel="Show the password" capsLockLabel="Caps Lock is on" autoComplete="new-password" value={password} onValueChange={setPassword} />
</Field>
```

# Link field

A field for one address of a page. It is an `Input` that shows a complete address as a chip with the name of the site. A `Field` names it and shows its error. Import: `@mattymroz/tessera/link-field`.

## Props

| Prop                    | Type                                                                      | Default   | Notes                                                                                                                                  |
| ----------------------- | ------------------------------------------------------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `placeholder`           | `string`                                                                  | required  | what stands in the empty field; in a pill it is the name of the button-like shape, such as "Add a link"                                |
| `labels`                | `LinkFieldLabels`                                                         | required  | `paste`, `confirm`, `wrong`, `open`, `copy`, `copied`, `notCopied`, `remove`: names of the buttons, `wrong` is the message of an error |
| `value`, `defaultValue` | `string`                                                                  | `''`      | controlled or starting address                                                                                                         |
| `onValueChange`         | `(address: string) => void`                                               | —         | a complete address with its protocol, or an empty text after removing; never an unfinished one                                         |
| `page`                  | `{ icon?: string; title?: string; description?: string; image?: string }` | —         | what the app knows about the page; `icon` and `image` are addresses of pictures                                                        |
| `loading`               | `string`                                                                  | —         | what the app waits for, read to a screen reader; a spinner stands in the place of the icon                                             |
| `variant`               | `'field' \| 'pill' \| 'card'` (the list `LINK_FIELD_VARIANTS`)            | `'field'` | `pill`: as wide as the name of the site; `card`: the picture, the title and the description under the field                            |
| `size`                  | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                    | inherited | sets `data-size`; the chip and the buttons follow it                                                                                   |

Every other prop of `Input` reaches the `<input>`: `name`, `required`, `disabled`, `readOnly`, `aria-label`, `ref`. LinkField takes no `className`, `style` or `render`.

## What counts as an address

`http` and `https` only. A missing protocol becomes `https://`, the name gets small letters, spaces and angle brackets around it are cut off, the rest stays as it was written. The name needs a dot and an ending of letters, or it is `localhost` or a number of a computer. An e-mail, another protocol, `javascript:` and a sentence are not addresses.

The chip shows the name without `www.`, always the one the address really leads to: `https://bank.example@evil.example` is shown as `evil.example`, and a name with letters of another alphabet in its technical form (`xn--…`). The rest of the address is shown in plain letters instead of codes.

## Rendered attributes

`<div data-component="link-field" data-recipe="link-field" data-variant data-size data-settled>` around the `control` of `Input`. `data-settled` is set while the chip is shown; the `<input>` then lies under it, invisible, with the whole address as its value. The start slot holds the chip (`<a data-link-field="site" data-recipe="control">`) and the rest of the address (`data-link-field="rest"`), the end slot the buttons (`data-link-field="copy|remove|paste|confirm"`). The card adds `<a data-slot="page" tabindex="-1">` with a `Picture` and the texts, joined to the field with `data-join="y"`.

## Behaviour

- Enter, leaving the field, pasting and dropping turn a complete address into a chip. The field keeps the focus and has the whole address selected, so a letter starts a new one, Control+C copies it and Delete removes it.
- A click on the field shows the whole address, selected, like the address bar of a browser. A click on the chip opens the page in a new tab.
- A text that is not an address stays in the field. It is marked as invalid after Enter or after leaving, and `labels.wrong` becomes the native message of the input: `FieldError` without children shows it and a form is not sent.
- Escape brings back the last address and does not reach a dialog around the field. Switching to another window does not end the editing.
- The paste button reads the clipboard. When the browser refuses, the field takes the focus and waits for Control+V.
- The cross clears the field; Control+Z brings the text back.
- Paste, confirm, copy and remove stay out of the Tab order, because the keyboard does the same in the field.
- With `readOnly` the address opens and copies but does not change. With `disabled` nothing in the field answers.
- The field never touches the network. The browser loads only the pictures from `page`; a missing icon gives way to a globe.

## Overflow

The rest of the address shrinks first, then the name in the chip; both end with an ellipsis. The buttons stay whole. The texts of a card wrap; the app shortens a long description.

## Example

```tsx
import { LinkField } from '@mattymroz/tessera/link-field'

<Field>
  <FieldLabel>Source</FieldLabel>
  <LinkField
    placeholder="Paste or type a link"
    labels={{ paste: 'Paste', confirm: 'Add the link', wrong: 'This is not an address of a page.', open: 'opens in a new tab', copy: 'Copy the address', copied: 'Copied', notCopied: 'Not copied', remove: 'Remove the link' }}
    value={source}
    onValueChange={setSource}
    page={page}
    loading={reading ? 'Reading the page' : undefined}
  />
  <FieldError />
</Field>
```

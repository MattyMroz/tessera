# Combobox

One choice from a long list that is narrowed by typing, as `Combobox` of Base UI with the list and the sliding pill of `Select`. Import: `@mattymroz/tessera/combobox`.

## Parts

`<Combobox>` holds the options, the value and the state of the list:

| Prop                                  | Type                                            | Default             | Notes                                                              |
| ------------------------------------- | ----------------------------------------------- | ------------------- | ------------------------------------------------------------------ |
| `options`                             | `readonly { value: string; label: string }[]`   | required            | extra fields reach the function that draws a row                   |
| `value`, `defaultValue`               | `string \| null`                                | `null`              | controlled or uncontrolled value                                   |
| `onValueChange`                       | `(value: string \| null) => void`               | —                   | `null` when the field is cleared                                   |
| `filter`                              | `((option, query: string) => boolean) \| null`  | search in the label | without case, accents and punctuation; `null` turns the filter off |
| `open`, `defaultOpen`, `onOpenChange` | `boolean`, `boolean`, `(open: boolean) => void` | `false`             | state of the list                                                  |
| `size`                                | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`          | inherited           | sets `data-size` for the field and the list                        |
| `name`, `required`                    | `string`, `boolean`                             | —                   | for a sent form                                                    |
| `disabled`, `readOnly`                | `boolean`                                       | `false`             |                                                                    |

`<ComboboxInput>` is the field. It takes the props of an `<input>`, and:

| Prop         | Type        | Default | Notes                                                                       |
| ------------ | ----------- | ------- | --------------------------------------------------------------------------- |
| `start`      | `ReactNode` | —       | icon before the text                                                        |
| `chevron`    | `boolean`   | `true`  | the sign at the end that opens the list                                     |
| `clearLabel` | `string`    | —       | adds the cross that clears the value, shown only with a value, and names it |

`<ComboboxContent>` is the list in a popup:

| Prop       | Type                    | Default    | Notes                                                                     |
| ---------- | ----------------------- | ---------- | ------------------------------------------------------------------------- |
| `empty`    | `ReactNode`             | required   | text when no option fits                                                  |
| `mark`     | `'check' \| 'dot'`      | `'check'`  | sign of the chosen option                                                 |
| `children` | `(option) => ReactNode` | plain rows | draws a row; return a `ComboboxItem` with `key` and `value` of the option |

`<ComboboxItem value icon trail>` is a row with its own icon and a text at the end.

No part takes `className`, `style` or `render`. A part outside of its host throws.

## Rendered attributes

`<div data-component="combobox" data-recipe="combobox" data-size>` around the field: `<div data-recipe="control" data-variant="field" data-focus="outer">` with `data-slot="icon"` for the start icon, the cross and the chevron, and the `<input role="combobox" data-slot="input">`. The popup is the list surface of `Select` (`data-recipe="surface" data-level="overlay" data-content="controls"`) with `data-combobox`; it copies the axes (`size`, `density`, `corners`, `curve`, `motion`) of the field. A row is `data-recipe="row"`; the text without options is `data-slot="empty"`.

## Behaviour

- Typing opens the list, narrows it and puts the pill on the best match, so Enter takes it. A click on the field or on the chevron opens the whole list with the pill on the chosen row.
- Arrow up and Arrow down open a closed list and move the pill; Enter chooses. Escape closes the list and brings back the text of the value; on a closed list it does nothing and reaches a dialog around the field.
- Leaving the field with a text that is not an option brings back the text of the value. Deleting the whole text clears the value, with the cross and without it.
- The pill slides to every new row: under the pointer, with the arrows and when a search changes the list.
- The rows are as wide as the field, and the popup stands as far from the ring of the field as every other popup stands from its trigger.

## Overflow

The field is never wider than its parent; a long value and a long placeholder end with an ellipsis. The popup is at least as wide as the field and at most as wide as the window; a long option ends with an ellipsis, and a long list scrolls without a bar.

## Example

```tsx
import { Combobox, ComboboxContent, ComboboxInput } from '@mattymroz/tessera/combobox'

<Combobox options={LANGUAGES} value={language} onValueChange={setLanguage}>
  <ComboboxInput aria-label="Language" placeholder="Find a language" clearLabel="Clear the language" />
  <ComboboxContent empty="No such language" />
</Combobox>
```

# Stat

One number with its name, its change and what it is compared with. Import: `@mattymroz/tessera/stat`.

## Props

Takes every native `<dl>` prop except `className` and `style`, and:

| Prop     | Type                                             | Default  | Notes                                                           |
| -------- | ------------------------------------------------ | -------- | --------------------------------------------------------------- |
| `label`  | `ReactNode`                                      | required | what the number counts                                          |
| `value`  | `number \| null`                                 | required | the number; `null` shows `empty` in its place                   |
| `empty`  | `ReactNode`                                      | —        | required with `null`: why there is no number                    |
| `format` | `(value: number) => string`                      | `String` | writes the number                                               |
| `unit`   | `ReactNode`                                      | —        | a quiet unit after the number                                   |
| `change` | `{ way: 'up' \| 'down' \| 'same'; text; tone? }` | —        | an arrow and how much; the tone says if it is good news         |
| `note`   | `ReactNode`                                      | —        | what the number is compared with                                |
| `size`   | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`           | `'lg'`   | the number in 15 px up to `md`, 20 px in `lg` and 28 px in `xl` |

## Rendered attributes

`<dl data-component="stat" data-recipe="stat" data-size>` with `<dt data-slot="label">`, `<dd data-slot="value">` and `<dd data-slot="note">`, so a screen reader hears the name and the number as a pair.

## Behaviour

- The number is a [Counter](counter.md), so it rolls when it changes and stays still at first.
- Down is sometimes better, so the arrow has no color of its own. Give the change a `tone`.
- It has no background. Put it in a `Card` to make it a tile.

## Overflow

The unit and the change go to the next line when they do not fit. The number is never cut.

## Example

```tsx
import { Stat } from '@mattymroz/tessera/stat'

<Stat label="Pages" value={1284} change={{ way: 'up', text: '12%', tone: 'success' }} note="Last week 1,146" />
```

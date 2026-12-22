# Status dot

A small sign and a word that say how something is. The shape carries the meaning, the color only adds to it. Import: `@mattymroz/tessera/status-dot`.

## Props

Takes every native `<span>` prop except `className`, `style` and `role`, and:

| Prop         | Type                                                                     | Default     | Notes                                                          |
| ------------ | ------------------------------------------------------------------------ | ----------- | -------------------------------------------------------------- |
| `children`   | `ReactNode`                                                              | —           | the word; without it `aria-label` is required                  |
| `aria-label` | `string`                                                                 | —           | names a sign that stands alone                                 |
| `variant`    | `'full' \| 'ring' \| 'minus' \| 'live'` (the list `STATUS_DOT_VARIANTS`) | `'full'`    | on, off, not quite, and going on right now                     |
| `tone`       | `Tone`                                                                   | `'neutral'` | color of the sign; the word keeps the color of text            |
| `announce`   | `boolean`                                                                | `false`     | `role="status"`: a screen reader says the word when it changes |
| `size`       | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                   | inherited   | size of the word and of the sign                               |

## Rendered attributes

`<span data-component="status-dot" data-recipe="status-dot" data-variant data-tone data-size>` with the sign in `data-slot="sign"`, hidden from a screen reader, and the word in `data-slot="label"`.

## Behaviour

- Four shapes are told apart without color: a full dot, a ring, a short bar, and a dot with a ring that breathes.
- Only `live` moves, and only `opacity`. Without motion its ring stands still. Every breathing ring is a layer of its own, so use it for what is going on right now, not for a whole column.
- A sign alone is an image with its name. Show the name in a [Tooltip](tooltip.md) as well.

## Overflow

A long word ends with an ellipsis; the sign keeps its size.

## Example

```tsx
import { StatusDot } from '@mattymroz/tessera/status-dot'

<StatusDot variant="live" tone="danger" announce>Recording</StatusDot>
```

# Link

A place to go, inside a sentence or on its own. Import: `@mattymroz/tessera/link`.

## Props

| Prop       | Type                                                     | Default  | Notes                                                                                                                                            |
| ---------- | -------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `href`     | `string`                                                 | —        | where it leads; required                                                                                                                         |
| `children` | `ReactNode`                                              | —        | the words of the link; required                                                                                                                  |
| `variant`  | `'line' \| 'draw' \| 'quiet'` (the list `LINK_VARIANTS`) | `'line'` | `line` always shows a pale line and darkens it on hover, `draw` draws the line under the pointer, `quiet` shows it at once under the pointer     |
| `external` | `string`                                                 | —        | adds the arrow and opens a new tab (`target="_blank"`, `rel="noreferrer"`, both can be overridden); the text names the arrow for a screen reader |
| `link`     | `ButtonLink`                                             | `'a'`    | the anchor of the router of the application, the same type as in `Button` and `NavItem`                                                          |

Every other `<a>` prop reaches the element. Link takes no `className` or `style`.

## Rendered attributes

`<a data-recipe="link" data-variant data-focus="outer">` with the words in `<span data-slot="label">`. An arrow or a drawn line adds `<span data-slot="tail">`: the arrow in `<span data-slot="arrow" role="img">` and the lines in `<span data-slot="lines" aria-hidden>`, one `<span data-slot="line">` for each row of the link, created on the first hover.

## Behaviour

- The size, the weight and the color come from the text around the link. There is no `size`: a link inside a heading is as big as the heading.
- The line stands 0.2 em under the baseline and both numbers are rounded to a full pixel, so a drawn line and an underline lie at the same height in one sentence.
- The drawn line enters from the first letter in 350 ms and leaves by the last one in 150 ms, in every row at once. It uses `scale` alone; a line interrupted halfway goes back the way it came. `link-lines.ts` measures the rows once, when the pointer or the keyboard focus comes, and again when the window changes its size meanwhile.
- With motion off or reduced the line comes and goes at once.
- The tail is glued to the last word: the arrow, and a comma after the link, never fall to the next row on their own.
- A press fades the words to half.
- In forced colors every variant is underlined all the time.

## Overflow

The words wrap like the text around them; an address without spaces breaks anywhere.

## Example

```tsx
import { Link } from '@mattymroz/tessera/link'

<Link href="/guide">booking guide</Link>
<Link href="/pricing" variant="draw">pricing page</Link>
<Link href="https://example.com" external="opens in a new tab">insurance company</Link>
```

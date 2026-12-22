# Image compare

Two pictures of one size in one place. Drag the edge between them, or hold to see the other one. Import: `@mattymroz/tessera/image-compare`.

## Props

Takes every native `<div>` prop except `className`, `style` and `children`, and:

- `aria-label` (`string`, required): what is compared.
- `before`, `after` (`{ src, alt, label? }`, required): the two pictures, of the same proportions. A label stands in its corner as long as its picture is seen.
- `variant` (`'slide' | 'hold'`, default `'slide'`): drag the edge, or press and hold to see `before` in the place of `after`.
- `defaultShare` (`number`, default `50`): how much of `before` is seen at the start, in percent.

## Rendered attributes

`<div data-component="image-compare" data-recipe="image-compare" data-variant>` with `role="slider"` and `aria-valuenow`, or `role="button"` and `aria-pressed` in the `hold` variant. The pictures are in `data-slot="after"` and in `data-slot="window"`, the edge in `data-slot="lane"`.

## Behaviour

- A press anywhere in the frame moves the edge there, and the edge stays under the pointer until the release, also outside the frame.
- The arrows move the edge by 1 %, Page Up and Page Down by 10 %, Home and End to one whole picture. In a right-to-left page the side arrows are turned around.
- In `hold` Space and Enter do the same as the mouse: the other picture is seen as long as the key is down.
- Only `translate` changes, so nothing is laid out again while the edge moves.

## Overflow

The frame is as wide as its parent and as high as `after`. `before` covers the same place.

## Example

```tsx
import { ImageCompare } from '@mattymroz/tessera/image-compare'

<ImageCompare
  aria-label="Page 7, before and after cleaning"
  before={{ src: original, alt: 'The page with text', label: 'Before' }}
  after={{ src: cleaned, alt: 'The page without text', label: 'After' }}
/>
```

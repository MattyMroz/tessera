# Picture

A picture that keeps its place from the first frame, so nothing around it moves when it comes. Its corners follow the card around it. Import: `@mattymroz/tessera/picture`.

## Props

Takes every native `<img>` prop except `className` and `style`, for example `loading`, `width`, `height`, `srcSet`, and:

| Prop       | Type                                                   | Default           | Notes                                                                           |
| ---------- | ------------------------------------------------------ | ----------------- | ------------------------------------------------------------------------------- |
| `src`      | `string \| undefined`                                  | required          | the address; `undefined` means that it is not known yet, and the place waits    |
| `alt`      | `string`                                               | required          | what is in the picture; an empty text for a picture that says nothing new       |
| `ratio`    | `'natural' \| 'square' \| 'photo' \| 'wide' \| 'page'` | `'natural'`       | shape of the place: the one of the picture, 1:1, 3:2, 16:9 or 2:3               |
| `fit`      | `'cover' \| 'contain'`                                 | `'cover'`         | fills the place and cuts the rest, or shows the whole picture                   |
| `edge`     | `boolean`                                              | `false`           | goes to the edges of the card around it; not together with `caption`            |
| `caption`  | `ReactNode`                                            | —                 | a line under the picture, which also names it                                   |
| `fallback` | `ReactNode`                                            | a crossed picture | what stands in the place when the picture cannot be shown; hidden from a reader |

## Rendered attributes

```html
<span data-component="picture" data-recipe="picture" data-slot="media" data-ratio data-fit data-edge? data-surface? data-state>
  <img data-slot="photo" />?
  <span data-slot="fallback" aria-hidden="true">…</span>
</span>
```

With a caption the frame stands in `<div role="figure" data-captioned>` next to the caption. `data-state` is `waiting`, `shown` or `failed`; the browser sets it from the picture itself, so a page without scripts shows every picture.

## Behaviour

- With a ratio the height is counted from the width in the first frame. With `natural` give `width` and `height`, so the browser can do the same.
- While the picture is on its way its place breathes; a picture from the cache is shown at once, without a fade.
- A picture that comes fades in on `--ts-motion-duration-scene`. Only `opacity` changes.
- A picture that fails leaves its place and its `alt`, and shows `fallback`.
- The frame is a surface inside a surface, so its corner is the corner of the card minus the distance to it. With `edge` it takes the corners of the card on the side where it stands: at the top as the first part, at the bottom as the last one, on both sides alone.
- A picture can stand anywhere among the parts of a `Card`, a `DialogPopup` or a `SheetPopup`, also before the header.

## Overflow

The frame is as wide as its parent and never wider. What does not fit in the ratio is cut, or with `fit="contain"` made smaller.

## Example

```tsx
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Picture } from '@mattymroz/tessera/picture'

<Card>
  <Picture edge src="/lake.jpg" alt="A lake under snowy mountains" ratio="photo" />
  <CardHeader level={3} title="The lake" description="Three days on foot, two huts" />
</Card>
```

# Carousel

A row of slides that scrolls sideways: a `section` with a native scroll container and `scroll-snap`, so a finger, a trackpad and momentum are the browser's own. Arrows, dots, a counter, thumbnails and dragging with the mouse are added on top. It never moves by itself. Import: `@mattymroz/tessera/carousel`.

## Props

| Prop                         | Type                                                  | Default        | Notes                                                                                               |
| ---------------------------- | ----------------------------------------------------- | -------------- | --------------------------------------------------------------------------------------------------- |
| `aria-label`                 | `string`                                              | required       | what the slides are                                                                                 |
| `previousLabel`, `nextLabel` | `string`                                              | required       | names of the arrows                                                                                 |
| `placeLabel`                 | `(at: number, count: number) => string`               | required       | a place in words, `2 of 6`; the name of a slide, a dot and a thumbnail, and the text of the counter |
| `roleLabels`                 | `{ carousel: string; slide: string }`                 | —              | `aria-roledescription` of the section and of a slide, in the language of the page                   |
| `variant`                    | `'row' \| 'focus' \| 'single'` (`CAROUSEL_VARIANTS`)  | `'row'`        | slides of their own width from the start edge; one in the middle with its neighbours; one at a time |
| `indicator`                  | `'dots' \| 'count' \| 'none'` (`CAROUSEL_INDICATORS`) | by the variant | `none` in a row; dots otherwise, or the counter above 8 slides                                      |
| `thumbs`                     | `ReactNode[]`                                         | —              | one small picture per slide, in a strip that takes the place of the indicator                       |
| `title`                      | `ReactNode`                                           | —              | a heading over the slides; the arrows then stand at the end of its line instead of under the slides |
| `value`, `defaultValue`      | `number`                                              | `0`            | index of the slide at the start edge or in the middle                                               |
| `onValueChange`              | `(value: number) => void`                             | —              | the new index, also while scrolling                                                                 |
| `size`, `sliding`            | the axes of the theme                                 | inherited      | height of the arrows, and how the pill of the dots and of the thumbnails travels                    |
| `children`                   | `ReactNode`                                           | required       | every child is a slide                                                                              |

Every other `<section>` prop reaches the element. It takes no `className` and no `style`.

In a `row` the child gives the slide its width, for example a `div` with a layout class. In `focus` and `single` the slide has the width of the carousel, in `focus` minus the room for the neighbours.

## Rendered attributes

- `<section data-component="carousel" data-recipe="carousel" data-variant data-size data-sliding>` with a `data-slot="head"` or a `data-slot="foot"` for the controls and `<div role="group" tabindex="0" data-slot="viewport">` for the slides.
- A slide is `<div role="group" data-slot="slide" data-current>`; in `focus` the others are `inert`.
- A dot is a button with a `data-slot="seat"`, the box of the pill, around a round `data-slot="mark"`. A thumbnail is a button with `data-slot="picture"` and `data-slot="number"`. Both carry `data-press`, the mark of a part that draws its own press.
- While the mouse holds the row it has `data-held` and does not snap.

## Behaviour

- The arrows of a row go on by as many slides as fit, the others by one. At the end an arrow is dimmed but keeps the focus. With one slide there are no controls.
- The mouse drags the row one to one; let go, it lands on the nearest slide, or on the next one after a flick. A drag never opens a link under the pointer, a click does. Dragging starts anywhere except on a field or a slider.
- In `focus` a click on a neighbour brings it to the middle. The neighbours are smaller (`--ts-motion-appear-scale`) and faded; only `scale` and `opacity` move.
- The dots keep their places: the pill lies on the current one, wider than it, and stretches to the next. The strip of thumbnails scrolls to keep the current one in the middle.
- The row is as tall as its tallest slide, so the page under it does not jump.
- With motion off or reduced the row jumps to the slide.

## Keyboard

Tab stops at the slides, then at the arrows. On the slides the arrow keys do what the arrows do, Home and End go to the ends; in right-to-left text ArrowLeft goes on. Dots and thumbnails are left out of the tab order, because they repeat what these keys do.

## Overflow

The heading wraps and the arrows go under it when they do not fit beside it. A long place in words ends with an ellipsis. Dots get closer in a narrow carousel, the strip of thumbnails scrolls.

## Example

```tsx
import { Carousel } from '@mattymroz/tessera/carousel'

<Carousel variant="focus" aria-label="Photos" previousLabel="Previous photo" nextLabel="Next photo" placeLabel={(at, count) => `${at} of ${count}`}>
  {photos.map(({ name, src }) => (
    <Picture key={name} src={src} alt={name} ratio="photo" />
  ))}
</Carousel>
```

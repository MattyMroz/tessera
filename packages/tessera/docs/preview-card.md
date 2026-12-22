# Preview card

A card that shows what is behind a link or who a person is, before anyone goes there. Built on Base UI `Preview Card`. Import: `@mattymroz/tessera/preview-card`.

The card is an extra for the eye: nothing in it can be clicked, and a screen reader and a finger go straight to the link. Everything it says is also on the page behind the link.

## Props

`PreviewCard` wraps one link or button:

| Prop       | Type                                     | Default    | Notes                                                                                          |
| ---------- | ---------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------- |
| `content`  | `ReactNode`                              | required   | what the card shows; it is mounted when the card opens, so it may load its own data            |
| `children` | one element                              | required   | the `Link` or `Button` it belongs to; it has to accept a `ref` and the events of an element    |
| `side`     | `'bottom' \| 'top' \| 'right' \| 'left'` | `'bottom'` | preferred side; the card flips when it does not fit, and slides along it to stay in the window |
| `arrow`    | `boolean`                                | `true`     | the arrow towards the link; it hides when the card had to move too far to point at the link    |

`PreviewCardGroup` takes `side`, `arrow` and `children` and gives every `PreviewCard` inside one shared card. A `PreviewCard` in a group ignores its own `side` and `arrow`.

## Parts

| Part                | Props                                       | Notes                                                                                                                                                         |
| ------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PreviewCardMedia`  | `src`, `srcSet`, `sizes`                    | a picture close to 16:9, cut to fit, 8 px from the edges of the card and concentric with it; its place is there before it loads and stays empty when it fails |
| `PreviewCardHeader` | `title` (required), `description`, `avatar` | the name and a line under it, centred on the avatar when there is one; the avatar is an `Avatar` of size `xl` with an empty `alt`                             |

Anything else goes under them: a `Text`, a row of `Badge`. A part outside of a card throws while rendering (`usePart` of `parts/slot.ts`).

## Rendered attributes

- Positioner: `data-recipe="preview-card" data-side data-align data-arrow`.
- Popup: `data-component="preview-card" data-slot="popup"` with the card `data-slot="card" data-recipe="surface" data-level="overlay" data-surface data-inset="card-small" data-material="solid"` and the arrow `data-slot="arrow"`. The arrow is the path of the tooltip arrow drawn over the shadow of the card, with a shadow of its own cut at the edge of the card, so the two read as one shape.
- Trigger: `data-popup-open` while its card is open, and `data-tooltip-trigger`, which tells the `control` recipe that a button is an anchor and must not scale when pressed.

The card is as wide as the `measure-narrow` of the type pillar plus its padding (about 310 px), at most the room in the window, and as tall as its content up to the room in the window; taller content scrolls. There is no `size` prop: the text is the text of a popover at every size.

## Behaviour

- Opens 500 ms after the pointer comes to rest on the link or the focus reaches it from the keyboard, and closes 200 ms after the pointer leaves. The pointer may cross the gap and enter the card. Escape closes it at once.
- Enters like a tooltip: opacity over `--ts-motion-duration-hover-out` with a slide of `--ts-motion-appear-shift` away from the link over `--ts-motion-duration-follow`; leaves by opacity over `--ts-motion-duration-press-in`.
- In a group the next link takes the card over without a delay: its place and size change in one frame, and the card flies there by `transform` over `--ts-motion-duration-follow` (`sliding/popup-flight.ts`, the flight of the menus of a menubar). The link never moves.
- A link broken over two lines gets the card at the line under the pointer.
- A finger opens nothing: a tap follows the link.

## Example

```tsx
import { PreviewCard, PreviewCardGroup, PreviewCardHeader, PreviewCardMedia } from '@mattymroz/tessera/preview-card'

<PreviewCardGroup>
  Translated by{' '}
  <PreviewCard content={<PreviewCardHeader avatar={<Avatar size="xl" alt="" src={photo} />} title="Ada Lovelace" description="Translator" />}>
    <Link href="/people/ada">Ada Lovelace</Link>
  </PreviewCard>
  , after{' '}
  <PreviewCard
    content={
      <>
        <PreviewCardMedia src={cover} />
        <PreviewCardHeader title="The first snow" description="Two children wait for a train." />
      </>
    }
  >
    <Link href="/chapters/11">The first snow</Link>
  </PreviewCard>
</PreviewCardGroup>
```

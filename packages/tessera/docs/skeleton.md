# Skeleton

A stand-in with the exact size of the content it waits for. `Skeleton` is the area that loads; `SkeletonText`, `SkeletonCircle` and `SkeletonBlock` are the shapes inside it, all drawn by the `skeleton` recipe. Import: `@mattymroz/tessera/skeleton`.

## Skeleton

| Prop      | Type                                                | Default   | Notes                                                                                            |
| --------- | --------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------ |
| `loading` | `boolean`                                           | required  | shows the stand-in or the content; the markup inside stays the same, so nothing is mounted again |
| `variant` | `'sweep' \| 'pulse'` (the list `SKELETON_VARIANTS`) | `'sweep'` | one light that passes over the whole area, or a change of strength of the whole area             |

Every other `<div>` prop reaches the element. Skeleton takes no `className` or `style`.

## Shapes

A shape works only inside `Skeleton`; anywhere else it throws an error that names both.

| Part             | Prop       | Type                                   | Notes                                                                                             |
| ---------------- | ---------- | -------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `SkeletonText`   | `children` | `ReactNode`                            | the text; while loading, an example of the same length: every line gets a bar as wide as the line |
| `SkeletonText`   | `lines`    | `number`, default `1`                  | bars when there is no text yet; the last of several is shorter                                    |
| `SkeletonCircle` | `children` | `ReactNode`                            | the content, usually an `Avatar`; its size is the size of the circle                              |
| `SkeletonCircle` | `size`     | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | the diameter without content: the height of a button                                              |
| `SkeletonBlock`  | `children` | `ReactNode`                            | the content; the block is as wide as its place                                                    |

Without content a block fills the box around it and is at least as tall as a button. `SkeletonText` goes inside `Text` or `Heading`, which give it the font size and the line height.

## Rendered attributes

`<div inert data-component="skeleton" data-recipe="skeleton" data-variant data-loading>` with the content and, for `sweep`, a `data-slot="light"` that cuts the traveling `data-slot="beam"`. The shapes are `data-slot="text"`, `data-slot="circle"` and `data-slot="block"`, each around a `data-slot="content"` that is hidden while loading, and `data-slot="line"` with a `data-slot="bar"`. When `loading` ends, `inert`, `data-loading` and the light go away and the slots stay as neutral wrappers.

## Behaviour

- A bar is the box of a line cut to the height of a capital letter (`text-box: trim-both cap alphabetic`), so it stands exactly where the letters will stand and does not change the height of the line, also in a heading.
- The light is a veil in the color of the surface under the area (`--_bg` of the nearest surface). In light mode it lifts the bars toward the surface; in dark mode it covers them and opens in the light. Between the bars it has the color of the surface, so only the bars seem to shine. It moves by `translate` only (`ts-sweep`, 1.2 s).
- The veil needs an even background. On a picture, a gradient or a tinted alert use `pulse`.
- Put one `Skeleton` in each card. One around several cards would draw the veil of the page over the cards.
- Put only what is loading into the area: the veil covers everything in it.
- While loading, the area is `inert`: a screen reader does not read the example text and nothing in it can be clicked or focused.
- When motion is off or reduced, the bars stand still in one even tone.
- In forced colors every shape is an outline.

## Example

```tsx
import { Skeleton, SkeletonCircle, SkeletonText } from '@mattymroz/tessera/skeleton'

<Skeleton loading={person === undefined}>
  <SkeletonCircle>
    <Avatar alt="" src={person?.photo}>AL</Avatar>
  </SkeletonCircle>
  <Text variant="label">
    <SkeletonText>{person?.name ?? 'Ada Lovelace'}</SkeletonText>
  </Text>
</Skeleton>
```

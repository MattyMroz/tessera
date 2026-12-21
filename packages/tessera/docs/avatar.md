# Avatar

A person or a team in the size of a button: a photo, initials or an icon, with an optional status dot. `Avatar` stands on Base UI (`Avatar.Root`, `Avatar.Image`, `Avatar.Fallback`), `AvatarGroup` is a `div` with `role="group"`; both use the `avatar` recipe. Import: `@mattymroz/tessera/avatar`.

## Avatar

| Prop       | Type                                              | Default    | Notes                                                                                                          |
| ---------- | ------------------------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------- |
| `alt`      | `string`                                          | required   | the name for a screen reader; an empty string when the name stands beside the avatar                           |
| `src`      | `string`                                          | —          | the address of the photo                                                                                       |
| `children` | `ReactNode`                                       | —          | one or two letters, or a count such as `+3`                                                                    |
| `icon`     | `ReactNode`                                       | —          | an icon in place of the letters                                                                                |
| `shape`    | `'circle' \| 'square'` (the list `AVATAR_SHAPES`) | `'circle'` | sets `data-variant`; the square has the corner of a checkbox (`--ts-shape-box`) and follows the corner setting |
| `status`   | `{ tone: Tone; label: string }`                   | —          | a dot in the corner; the label is read after the name                                                          |
| `size`     | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`            | inherited  | sets `data-size`: 16, 20, 24, 28 and 36 px, the height of a button without its touch minimum                   |

`AvatarGroup` takes `aria-label` (required) and `size`, and lays its avatars over each other. Every other `<span>` or `<div>` prop reaches the element. Neither takes `className`, `style` or `render`.

## Rendered attributes

`<span role="img" aria-label data-component="avatar" data-recipe="avatar" data-variant data-size>`, or `aria-hidden` when there is no name and no status. Inside, `data-slot="face"` holds the photo (`data-slot="photo"`) and the letters (`data-slot="label"`) or the icon (`data-slot="icon"`); `data-slot="status"` is the dot.

## Behaviour

- The photo is in the HTML from the server. It covers the letters in one frame when it has loaded; when it fails, the letters stay.
- The letters are one step smaller than the text of a button, so two of them clear the status dot. Below `md` give one letter. A text wider than the face ends with an ellipsis.
- In a group the letters and the icon stand in the middle of the part you can see, not of the whole face, so the next face does not cut them. The last face is whole, so its count stays in its center.
- The empty face has the fill of a soft button mixed with the surface under it. It is opaque, so faces can overlap, and it shows on a page, a card and a popup.
- The hole around the status dot is cut out of the face, so a hovered row shows through it.
- The gap between the faces of a group has the color of the surface under the group. A group wider than its place wraps to the next line; give a count instead of more than a few faces.
- In the icon slot of a button or a menu row an avatar of size `xs` stands where the icon would.
- In forced colors the face gets an outline and the dot is `Highlight`; the label tells the status.

## Example

```tsx
import { Avatar, AvatarGroup } from '@mattymroz/tessera/avatar'

<Avatar alt="Ada Lovelace" src="/ada.jpg" status={{ tone: 'success', label: 'Online' }}>AL</Avatar>
<AvatarGroup aria-label="Translators">
  <Avatar alt="Ada Lovelace" src="/ada.jpg">AL</Avatar>
  <Avatar alt="Grace Hopper">GH</Avatar>
  <Avatar alt="3 more translators">+3</Avatar>
</AvatarGroup>
```

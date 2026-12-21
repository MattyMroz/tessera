# Toggle

A button that stays on until it is pressed again (`aria-pressed`). The state comes from Base UI `Toggle`, the look and the press from `Button`. Import: `@mattymroz/tessera/toggle`.

## Props

| Prop              | Type                                        | Default   | Notes                                                                                                         |
| ----------------- | ------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------- |
| `pressed`         | `boolean`                                   | —         | controlled state                                                                                              |
| `defaultPressed`  | `boolean`                                   | `false`   | state at the start                                                                                            |
| `onPressedChange` | `(pressed: boolean) => void`                | —         | called with the new state                                                                                     |
| `variant`         | `'soft' \| 'solid' \| 'outline' \| 'glyph'` | `'soft'`  | how it looks when it is on: a gray plate, a solid plate, a solid plate from an outline, or only a filled icon |
| `icon`            | `ReactNode`                                 | —         | icon before the text                                                                                          |
| `size`            | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`      | inherited | sets `data-size`                                                                                              |
| `children`        | `ReactNode`                                 | —         | the text; without it `aria-label` is required                                                                 |

Every other `<button>` prop except `className` and `style` reaches the element.

## Rendered attributes

The `<button>` of `Button` (`data-recipe="control"`) with `data-component="toggle"`, `aria-pressed` and `data-toggle="on|off|filled"`.

## Behaviour

- While it is off, the icon and the text of `soft`, `solid` and `glyph` are gray, also under the pointer, so on and off never look alike.
- The state changes in one frame; the whole button gives way by three percent under the finger.
- `glyph` fills the icon with its own color, so it needs a closed shape such as a star, a heart or a pin.

## Example

```tsx
import { Toggle } from '@mattymroz/tessera/toggle'

<Toggle aria-label="Bold" icon={<Bold />} defaultPressed />
<Toggle variant="glyph" aria-label="Star the draft" icon={<Star />} />
```

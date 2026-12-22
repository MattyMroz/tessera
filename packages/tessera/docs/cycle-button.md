# Cycle button

A button that goes through two, three or four modes, one with every press. The icon and the name turn on a drum behind the button, small dots say which of the modes it is. It is a `Button`; the drum is CSS transitions of `translate` and `opacity`. Import: `@mattymroz/tessera/cycle-button`.

## Props

| Prop                    | Type                                                    | Default        | Notes                                                                                          |
| ----------------------- | ------------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------------- |
| `aria-label`            | `string`                                                | required       | what the button switches, such as "Repeat"; a screen reader hears it with the name of the mode |
| `modes`                 | two to four of `{ value, label, icon? }` (`CycleMode`)  | required       | in the order of the presses; the type refuses one mode and five                                |
| `value`, `defaultValue` | `string`                                                | the first mode | the mode, controlled or uncontrolled                                                           |
| `onValueChange`         | `(value: string) => void`                               | —              | the new mode                                                                                   |
| `dots`                  | `boolean`                                               | `true`         | the dots at the end; without them the name stands in the middle                                |
| `iconOnly`              | `boolean`                                               | `false`        | only the icon, and the name in a `Tooltip`; then every mode needs an icon                      |
| `variant`               | `'solid' \| 'soft' \| 'outline' \| 'raised' \| 'ghost'` | `'soft'`       | the looks of `Button`                                                                          |
| `size`                  | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                  | inherited      | sets `data-size`                                                                               |

`disabled`, `ref`, `onClick` and every other `<button>` prop reach the button. A handler that calls `preventDefault()` keeps the mode. CycleButton takes no `className`, `style` or `children`.

## Rendered attributes

`<button data-component="cycle-button" data-cycle-button data-recipe="control" data-variant data-lead data-dots aria-label="Repeat: Repeat all">` with `<span data-slot="drum">` › `<span data-slot="face" data-place="before|here|after">` for every mode and `<span data-slot="dots">` › `<span data-slot="dot">`, `<span data-slot="now">`. After the button a hidden `<span role="status">` says the new mode.

## Behaviour

- The button is always as wide as its longest name: all names lie in one cell of a grid, so nothing beside it moves and nothing is measured.
- A press sends the old name up and brings the next one from below, Arrow up does the opposite. After the last mode comes the first one, and the drum turns on in the same way.
- A press during the turn takes over from the place where the drum is, because the places are CSS transitions.
- Two modes lie on the drum twice, so the one that leaves is never the one that comes.
- With motion turned off or reduced the name changes in one frame.
- The dots stand one above another because the drum turns that way. The dark one travels with the drum.

## When something else is better

Five modes and more, or a mode reached by mistake that does harm, such as a page made public: use `Select`. One mode out of a few that should all be seen: `ToggleGroup`. On and off: `Toggle` or `Switch`.

## Overflow

In a narrow place the name ends with an ellipsis; the icon and the dots stay whole.

## Example

```tsx
import { CycleButton } from '@mattymroz/tessera/cycle-button'
import Repeat from 'lucide-react/icons/repeat'
import Repeat1 from 'lucide-react/icons/repeat-1'

<CycleButton
  aria-label="Repeat"
  modes={[
    { value: 'all', label: 'Repeat all', icon: <Repeat /> },
    { value: 'one', label: 'Repeat one', icon: <Repeat1 /> },
  ]}
  value={repeat}
  onValueChange={setRepeat}
/>
```

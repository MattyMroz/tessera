# Toast

Short messages at the bottom of the window that leave on their own, as `Toast` of Base UI on the `surface` recipe. Import: `@mattymroz/tessera/toast`.

## Parts

`createToasts()` makes the object that sends messages. Create it once, in a module, and call it from anywhere, also outside of React:

| Method                | Type                                  | Notes                                                                        |
| --------------------- | ------------------------------------- | ---------------------------------------------------------------------------- |
| `add(toast)`          | `(toast: ToastOptions) => string`     | shows a message and returns its id; the id of a message on screen updates it |
| `update(id, changes)` | `(id, Partial<ToastOptions>) => void` | changes a message in place; its time starts again                            |
| `close(id?)`          | `(id?: string) => void`               | closes one message, or all of them without an id                             |

`ToastOptions`:

| Field         | Type                                                                    | Default        | Notes                                                                               |
| ------------- | ----------------------------------------------------------------------- | -------------- | ----------------------------------------------------------------------------------- |
| `title`       | `ReactNode`                                                             | required       | what happened                                                                       |
| `description` | `ReactNode`                                                             | —              | one more line                                                                       |
| `tone`        | `'neutral' \| 'accent' \| 'success' \| 'info' \| 'warning' \| 'danger'` | —              | `success`, `info`, `warning` and `danger` bring an icon in their color              |
| `icon`        | `ReactNode`                                                             | from `tone`    | replaces the icon; `null` removes it                                                |
| `action`      | `{ label: string; onClick: () => void }`                                | —              | one button; it runs `onClick` and closes the message                                |
| `busy`        | `boolean`                                                               | `false`        | a spinner instead of the icon, and no time limit until an update sets it to `false` |
| `timeout`     | `number`                                                                | from `Toaster` | milliseconds on screen; `0` keeps the message until it is closed                    |
| `id`          | `string`                                                                | generated      | own id, to update the message later                                                 |

`<Toaster>` is the place where the messages appear, one for each `createToasts()`:

| Prop         | Type                                                    | Default    | Notes                                                                                                    |
| ------------ | ------------------------------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------- |
| `toasts`     | `Toasts`                                                | required   | what `createToasts()` returned                                                                           |
| `aria-label` | `string`                                                | required   | name of the region                                                                                       |
| `closeLabel` | `string`                                                | required   | name of the cross in every message                                                                       |
| `enter`      | `'slide' \| 'fade' \| 'none'` (the list `TOAST_ENTERS`) | `'slide'`  | how a message appears and leaves                                                                         |
| `tinted`     | `boolean`                                               | `false`    | the whole card in a weak shade of its tone, not only the icon                                            |
| `align`      | `'end' \| 'center'`                                     | `'end'`    | the bottom corner or the middle of the bottom edge                                                       |
| `within`     | `'window' \| 'parent'`                                  | `'window'` | `parent` renders in place, at the bottom of the nearest positioned element; `window` renders in a portal |
| `timeout`    | `number`                                                | `4000`     | time of a message that has none of its own                                                               |
| `limit`      | `number`                                                | `3`        | how many are visible; older ones wait invisible                                                          |
| `size`       | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                  | inherited  | sets `data-size`                                                                                         |

No part takes `className`, `style` or `render`.

## Rendered attributes

`<div role="region" data-component="toast" data-recipe="toast" data-enter data-align data-within data-size>` with one card for a message: `<div role="dialog" data-slot="card" data-recipe="surface" data-variant="toast" data-level="overlay" data-surface data-inset="group" data-tone>`. In the card `data-slot="content"` holds `data-slot="message"` (`icon`, `title`, `description`) and `data-slot="controls"` (the action and the cross). Base UI sets `data-expanded`, `data-behind`, `data-limited`, `data-starting-style`, `data-ending-style` and the variables `--toast-index`, `--toast-offset-y`, `--toast-height` and `--toast-frontmost-height`.

## Behaviour

- Stack: the newest message is in front; each older one looks out `--ts-space-group` above it and is a little narrower. Under the pointer or with the focus inside the stack spreads out with equal gaps, also over the gaps between the cards.
- Time: it stands still under the pointer, with the focus inside and while the window is not active.
- A message is swiped away down, left or right.
- Enter: `slide` comes from the edge with a fade, `fade` only fades, `none` is there in the first frame. With the motion `off` and under reduced motion nothing travels; a fade stays under reduced motion.
- Keyboard: F6 moves to the messages and back, Tab goes through them, Escape closes the message in focus and gives the focus back.
- A screen reader reads the title and the description when the message appears (`aria-live="polite"` of Base UI).

## Overflow

The stack is as wide as a readable line (`--ts-type-measure`) and never wider than the window without `--ts-space-card` on both sides. The texts wrap and the icon stays on the first line; when less than 12 characters would stay beside the buttons, the buttons move under the text.

## Example

```tsx
import { createToasts, Toaster } from '@mattymroz/tessera/toast'

export const toasts = createToasts()

<Toaster toasts={toasts} aria-label="Notifications" closeLabel="Close" />

toasts.add({ tone: 'success', title: 'Report exported', description: '24 pages, 18 MB' })
toasts.add({ title: 'Page 12 deleted', action: { label: 'Undo', onClick: restore } })
```

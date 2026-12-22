# Action button

A `Button` that leads its own work: rest, working, done or failed, and rest again, without a change of width. Import: `@mattymroz/tessera/action-button`.

## Props

| Prop           | Type                                        | Default       | Notes                                                                                                                                       |
| -------------- | ------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`     | `ReactNode`                                 | —             | the label at rest; without it `icon` and `aria-label` are required                                                                          |
| `workingLabel` | `string`                                    | —             | the label while the action works; required                                                                                                  |
| `doneLabel`    | `string`                                    | —             | the label after it has worked; required                                                                                                     |
| `failedLabel`  | `string`                                    | —             | the label after it has failed; required                                                                                                     |
| `onAction`     | `(signal: AbortSignal) => unknown`          | —             | what the button does; a returned promise leads the states, anything else is done at once; a thrown error or a rejected promise is a failure |
| `onFail`       | `(error: unknown) => void`                  | `reportError` | the error of a failed action                                                                                                                |
| `icon`         | `ReactNode`                                 | —             | the mark at rest; the marks of the other states stand in the same place                                                                     |
| `hold`         | `boolean`                                   | `false`       | the action starts after the button has been held for one second                                                                             |
| `stopLabel`    | `string`                                    | —             | lets a press stop the work: the `signal` is aborted and the button rests; the text names the stop mark for a screen reader                  |
| `onStop`       | `() => void`                                | —             | somebody stopped the work; needed only with `state`                                                                                         |
| `clock`        | `boolean`                                   | `false`       | counts the time of the work next to `workingLabel`; only with a label                                                                       |
| `state`        | `'idle' \| 'working' \| 'done' \| 'failed'` | —             | the state held by the page; without it the button leads the states itself                                                                   |

`variant`, `tone`, `size`, `hug`, `type`, `disabled` and every other `<button>` prop are the ones of `Button`. There is no `onClick`, `busy` or `iconEnd`. ActionButton takes no `className`, `style` or `render`.

## Rendered attributes

The `<button>` of `Button` with `data-component="action-button"` and `data-action-button` (the state). Its label holds `<span data-slot="faces">` with one `<span data-slot="face" data-face data-place>` for each state, all in one cell of a grid; three of them are `aria-hidden`. With `hold` a second copy of the faces lies in `<span data-slot="hold" aria-hidden>`, in inverted colors. After the button stands `<span role="status">`, one pixel big, with the label of the current state.

## Behaviour

- Width: the button is as wide as its widest state. After ten minutes the clock takes one more digit.
- States: `done` is shown for 1.6 s and `failed` for 3.2 s, then the button rests. A press during either of them starts the action again.
- While it works the button is `aria-disabled`, keeps the focus and ignores a press. With `stopLabel` it stays active, and a solid button turns to the raised look, because it no longer asks for the main action.
- The second click of a double click is ignored, however quick the action was.
- Motion: the old label leaves in 50 ms and only then the new one comes in 150 ms. The check is uncovered from its beginning to its end by two opposite moves, so nothing is painted again in a frame of motion.
- Hold: the fill crosses the button in one second and carries the letters in inverted colors. Letting go, leaving the button or losing the focus takes it back four times as fast. Enter and Space work the same way. A click made by assistive technology starts the action at once. With motion off or reduced the fill grows in four steps.
- A button that leaves the page does not stop its action and shows nothing more; a failure still reaches `onFail`.
- A screen reader hears each new state from the status element; it is a sibling of the button, so it also works inside a dialog.

## Overflow

Every label stays on one line and ends with an ellipsis when the place is too narrow, and the pointer over a cut label shows it whole as the native `title`; the marks and the clock stay whole.

## Example

```tsx
import { ActionButton } from '@mattymroz/tessera/action-button'

<ActionButton variant="solid" workingLabel="Saving" doneLabel="Saved" failedLabel="Try again" onAction={() => save(draft)}>
  Save changes
</ActionButton>
<ActionButton hold variant="soft" tone="danger" workingLabel="Deleting" doneLabel="Deleted" failedLabel="Try again" onAction={remove}>
  Hold to delete
</ActionButton>
<ActionButton clock stopLabel="Stop" variant="solid" workingLabel="Generating" doneLabel="Generated" failedLabel="Try again" onAction={(signal) => generate({ signal })}>
  Generate
</ActionButton>
```

# Sheet

A panel that slides in from an edge of the window, built on Base UI `Drawer`, so a swipe pushes it away again. Import: `@mattymroz/tessera/sheet`.

## Parts

| Part               | Base UI part                                     | Notes                                                                                                                                                                                                                                                                                                            |
| ------------------ | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Sheet`            | `Drawer.Root`                                    | `side: 'right' \| 'left' \| 'bottom'` (default `'right'`); state: `open`, `defaultOpen`, `onOpenChange`, `onOpenChangeComplete`, `actionsRef`; `modal` (default `true`); `disablePointerDismissal` (default `false`, and `true` when the sheet is not modal, so a click on the page beside it does not close it) |
| `SheetTrigger`     | `Drawer.Trigger`                                 | renders a Tessera `Button`; takes `ButtonProps`                                                                                                                                                                                                                                                                  |
| `SheetPopup`       | `Portal` → `Backdrop` + `Viewport` → `Popup`     | the host of the slots below; `variant: 'island' \| 'edge'` (default `'island'`), `handle` (default `true` at the bottom, `false` at a side) and the `Drawer.Popup` props (`initialFocus`, `finalFocus`, native props)                                                                                            |
| `SheetTitle`       | `Drawer.Title`                                   | slot `title`: `text` recipe, variant `title`; names the sheet                                                                                                                                                                                                                                                    |
| `SheetDescription` | `Drawer.Description`                             | slot `description`: `text` recipe, variant `description`; describes the sheet                                                                                                                                                                                                                                    |
| `SheetBody`        | `Drawer.Content` + [Scroll area](scroll-area.md) | content that scrolls while the title and the actions stay; takes `ScrollArea` props without `orientation` and `maxHeight`; `aria-label` required                                                                                                                                                                 |
| `SheetActions`     | —                                                | slot `actions`: the buttons at the bottom of the sheet, aligned to the end, the same rule as `DialogActions`                                                                                                                                                                                                     |
| `SheetClose`       | `Drawer.Close`                                   | renders a Tessera `Button`; takes `ButtonProps`; a control, not a slot                                                                                                                                                                                                                                           |
| `SheetDismiss`     | `Drawer.Close`                                   | slot `close`: icon-only `Button` with the lucide `X` in the top-end corner, sized by the line of the title like `DialogDismiss`; `aria-label` required                                                                                                                                                           |

No part takes `className`, `style` or the Base UI `render`. `SheetPopup` outside `Sheet` throws while rendering (`useHost` of `parts/slot.ts`).

The sides are the sides of the window, not of the text: an app that reads from right to left passes `side="left"` itself.

## Slots

The same model as [Dialog](dialog.md#slots): `SheetPopup` takes `SheetTitle`, `SheetDescription`, any content, `SheetActions`, `SheetDismiss` in this order; a part outside `SheetPopup` or inside another part throws while rendering, and slots out of order throw when the sheet mounts. Content that may be longer than the window belongs in one `SheetBody`; content without it scrolls together with the title.

## Size

One width: the `measure` of the type pillar plus the padding on both sides (about 410 px), at most the window. A side sheet is as tall as the window; a sheet at the bottom is as tall as its content and leaves the `card` gap free at the top. In a window narrower than the sheet, `island` keeps its gap on both sides and `edge` leaves 2 × the `dialog` gap of the page in sight. There is no `size` prop: the sheet holds a task, and its controls follow the `size` axis on their own.

## Overflow

- Title, description and text: wrap and break a word longer than the line anywhere. They never shrink; the body does.
- Labels of the buttons in `SheetActions`: one line with an ellipsis; the row wraps, and becomes a column on a page narrower than the `narrow` container width.

## Rendered attributes

- Backdrop, only when the sheet is modal: `data-recipe="surface" data-variant="backdrop" data-sheet`.
- Viewport: `data-component="sheet" data-recipe="sheet" data-variant data-side data-modal`, fixed over the window. A sheet that is not modal lets the pointer through beside the panel.
- Panel: `data-slot="panel" data-recipe="surface" data-level="modal" data-surface data-inset="dialog"`, with `data-handle` when it shows the handle. Base UI adds `data-swiping` while it is dragged and `data-starting-style` and `data-ending-style` for the entry and the exit.
- `edge` has square corners at its edge of the window and paints 20 px beyond it, so a pull against the edge never shows a gap.

## Behaviour

- The panel enters and leaves by `translate` alone over `--ts-motion-duration-scene` (250 ms) with `--ts-motion-ease-emphasized`; the backdrop fades with it. With the system reduced motion the panel stands in its place and fades; with the motion `off` it is there at once.
- A swipe towards the edge follows the pointer and the finger; past half of the panel, or thrown, it closes in a time that follows the speed, otherwise it comes back. The backdrop fades with the distance. A drag on a `Slider` or on the bar of a `ScrollArea` stays theirs, a mouse selects text in `SheetBody`, and a finger scrolls the body first and pulls the sheet only from its top.
- Focus moves to the panel, so a screen reader reads the title and a phone does not raise its keyboard; Tab goes to the first control. Focus stays inside while the sheet is modal and returns to the trigger on close. Escape closes the sheet; a click on the backdrop closes a modal one.
- A modal sheet locks the scroll of the page and keeps the room of its scrollbar (`scrollbar-gutter`, Base UI), so the page does not jump. A sheet that is not modal leaves the page alone.
- Popups opened from the sheet lie above it, and Escape closes only the top one.

## Example

```tsx
import { Sheet, SheetActions, SheetBody, SheetClose, SheetDescription, SheetDismiss, SheetPopup, SheetTitle, SheetTrigger } from '@mattymroz/tessera/sheet'

<Sheet>
  <SheetTrigger variant="outline">Project settings</SheetTrigger>
  <SheetPopup>
    <SheetTitle>Project settings</SheetTitle>
    <SheetDescription>They apply to every chapter you add from now on.</SheetDescription>
    <SheetBody aria-label="Settings">…</SheetBody>
    <SheetActions>
      <SheetClose>Cancel</SheetClose>
      <SheetClose variant="solid">Save</SheetClose>
    </SheetActions>
    <SheetDismiss aria-label="Close" />
  </SheetPopup>
</Sheet>
```

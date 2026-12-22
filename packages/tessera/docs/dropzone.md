# Dropzone

A place that takes files: dropped on it, chosen with its button or pasted, and a list of these files with their progress. There is no Base UI part for it; the drag, the paste and the file dialog are those of the browser. Import: `@mattymroz/tessera/dropzone`.

The zone hands over the files and explains the ones it refused. It does not upload: the consumer keeps the queue and passes its state to `DropzoneFile`.

## Dropzone

| Prop             | Type                                               | Default  | Notes                                                                                                                                                                                                                             |
| ---------------- | -------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`          | `ReactNode`                                        | required | what goes here. A phone has nothing to drop, so on a phone prefer words that also fit the button, for example `Add pages`                                                                                                         |
| `browseLabel`    | `string`                                           | required | the button that opens the file dialog                                                                                                                                                                                             |
| `dropLabel`      | `(count: number, fits: boolean) => string`         | required | replaces the title while files are held over the zone; `fits` is `false` when no file in the drag has an accepted type                                                                                                            |
| `addedLabel`     | `(count: number) => string`                        | required | spoken by a screen reader after files were taken                                                                                                                                                                                  |
| `rejectionLabel` | `(rejections: readonly FileRejection[]) => string` | required | replaces the description, in the danger tone and as an `alert`, until the next files; a rejection is `{ file, name, problem }`, where `name` is cut to 24 characters and `problem` is `'folder'`, `'type'`, `'size'` or `'count'` |
| `onFiles`        | `(files: readonly File[]) => void`                 | required | the files that fit; never called with none                                                                                                                                                                                        |
| `onReject`       | `(rejections: readonly FileRejection[]) => void`   | —        | the files that do not                                                                                                                                                                                                             |
| `description`    | `ReactNode`                                        | —        | the limits in words. Give it always: its line is the place of a rejection, so nothing moves                                                                                                                                       |
| `accept`         | `string`                                           | —        | the same list as in `<input type="file">`: types, `image/*`, extensions. Its first two kinds are written on the sheets                                                                                                            |
| `maxSize`        | `number`                                           | —        | bytes per file                                                                                                                                                                                                                    |
| `maxFiles`       | `number`                                           | —        | files per drop, so pass what is left of the limit; `1` also makes the file dialog take one file                                                                                                                                   |
| `variant`        | `'area' \| 'row'` (the list `DROPZONE_VARIANTS`)   | `'area'` | a tall area with the text in the middle, or one low row with the button at the end                                                                                                                                                |
| `dashed`         | `boolean`                                          | `false`  | a dashed line instead of the fill                                                                                                                                                                                                 |
| `page`           | `boolean`                                          | `false`  | takes files dropped or pasted anywhere in the window; a scrim with the drop label covers the page while they are held over it. A drop on another zone still belongs to that zone                                                  |
| `disabled`       | `boolean`                                          | `false`  | nothing is taken; a file dropped on it does not open in the tab                                                                                                                                                                   |

The zone fills the width it gets. It has no `size`: it is an area of text, not a control. Its button and its sheets follow the `size` axis on their own, the text does not.

## DropzoneFiles

`aria-label` (required) names the list; `layout` is `'list'` (default) or `'grid'`, with large thumbnails. An empty list takes no place, so keep it mounted: the first file then rises like the next ones.

## DropzoneFile

| Prop                       | Type                    | Default  | Notes                                                                                                                                         |
| -------------------------- | ----------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                     | `string`                | required | cut in the middle when it does not fit, so the number and the extension stay; in full as a `title`                                            |
| `preview`                  | `string \| File`        | —        | an address, or the file itself: a picture shows as a thumbnail, and its object URL is revoked with the row. Anything else shows its extension |
| `detail`                   | `ReactNode`             | —        | one line under the name: how much is sent, the size, the reason of a failure                                                                  |
| `progress`                 | `number`                | —        | `0`–`1`, drawn by [Progress](progress.md)                                                                                                     |
| `done`                     | `boolean`               | `false`  | a check after the name, no bar                                                                                                                |
| `failed`                   | `boolean`               | `false`  | the detail and the bar in the danger tone                                                                                                     |
| `onRetry` + `retryLabel`   | `() => void` + `string` | —        | a button that starts again; the label is required with it and names the file                                                                  |
| `onRemove` + `removeLabel` | `() => void` + `string` | —        | a button that removes; the label is required with it and names the file                                                                       |

## Rendered attributes

- Zone: `<div data-component="dropzone" data-recipe="dropzone" data-dropzone="zone" data-variant data-line data-over="fits | wrong" data-disabled>` with the slots `sheets`, `text`, `browse` (a ghost `Button` on the same white paper as the sheets) and `spoken` (`role="status"`).
- Page cover: `<div data-dropzone="curtain" data-over>` in `<body>`, only while files are over the window; it lets the pointer through.
- List: `<ul data-dropzone="files" data-layout>`, its rows `<li data-slot="file" data-failed>` with `thumb`, `lines` and `tools`; the bar is a `Progress` named by the file.

## Behaviour

- The button is the only stop of Tab; Enter and Space open the file dialog, and so does a click anywhere on the zone. Paste works while the focus is in the zone, or anywhere with `page`.
- While files are held over it, the fill gets two steps darker at once, the title gives way to the drop label without the two ever lying on each other, and the sheets fan out in `--ts-motion-duration-draw-in` with `translate` and `rotate`. Without motion they change places in one frame.
- A mounted zone keeps a file that misses it from opening in the tab: the window refuses it.
- A new row rises and fades in; a drop of many files starts them one after another, at most eight steps. The list takes its new height in one frame.
- Removing a file moves the focus to the next row, then to the previous one, and after the last file to the button of the nearest zone.
- The height of a zone has room for a rejection of two lines, so the page under it stays where it is.

## Overflow

Title and description wrap anywhere. A row whose button does not fit beside at least 12 characters of text puts the button on a line of its own. In the list the name and the detail take one line each.

## Example

```tsx
import { Dropzone, DropzoneFile, DropzoneFiles } from '@mattymroz/tessera/dropzone'

<Dropzone
  title="Drop pages here"
  description="PNG or JPG, up to 10 MB"
  browseLabel="Choose files"
  dropLabel={(count, fits) => (fits ? `Release to add ${count}` : 'Only pictures can be added')}
  addedLabel={(count) => `Files added: ${count}`}
  rejectionLabel={([first]) => `${first?.name} cannot be added`}
  accept="image/png,image/jpeg"
  maxSize={10 * 1024 * 1024}
  onFiles={upload}
/>

<DropzoneFiles aria-label="Pages">
  {queue.map(({ id, file, sent }) => (
    <DropzoneFile key={id} name={file.name} preview={file} progress={sent / file.size} done={sent === file.size} onRemove={() => remove(id)} removeLabel={`Remove ${file.name}`} />
  ))}
</DropzoneFiles>
```

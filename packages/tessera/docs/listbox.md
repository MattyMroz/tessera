# Listbox

A list that stays open on the page and from which one row or several are chosen. The keyboard, the ranges and the focus come from the Base UI Listbox (`ListboxPreview`, a preview in 1.10, so it is kept behind this API), the rows from the `row` recipe, the pills from `sliding/`. Import: `@mattymroz/tessera/listbox`.

## Props

| Prop                    | Type                                                                   | Default   | Notes                                                                                                                                                |
| ----------------------- | ---------------------------------------------------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aria-label`            | `string`                                                               | required  | name of the list                                                                                                                                     |
| `options`               | `readonly (ListboxOption \| ListboxGroup)[]`                           | required  | the rows, or groups of rows with a name                                                                                                              |
| `multiple`              | `boolean \| 'toggle'`                                                  | `false`   | `true` as in a file manager: a click chooses one row, Ctrl adds one, Shift takes everything between; `'toggle'`: every click adds or removes one row |
| `value`, `defaultValue` | `string \| null`, with `multiple` `readonly string[]`                  | —         | the choice, controlled or uncontrolled                                                                                                               |
| `onValueChange`         | `(value: string) => void`, with `multiple` `(value: string[]) => void` | —         | the whole new choice                                                                                                                                 |
| `variant`               | `'plain' \| 'track'` (the list `LISTBOX_VARIANTS`)                     | `'plain'` | rows on the surface around them with a gray choice, or a sunken track with a white one                                                               |
| `mark`                  | `'check' \| 'dot'`                                                     | —         | a sign at the start of a chosen row; its column is always there, so the names do not move                                                            |
| `maxHeight`             | `number`                                                               | —         | height in pixels at which the rows start to scroll, in a `ScrollArea`                                                                                |
| `empty`                 | `ReactNode`                                                            | —         | the line shown in place of the list when `options` is empty                                                                                          |
| `disabled`              | `boolean`                                                              | `false`   | dims the list and blocks it                                                                                                                          |
| `size`                  | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                 | inherited | sets `data-size`: height of a row, text and icon                                                                                                     |
| `sliding`               | `'stretch' \| 'glide' \| 'bounce' \| 'off'`                            | inherited | how the pills travel                                                                                                                                 |

`ListboxOption`:

| Field      | Type        | Notes                                                                       |
| ---------- | ----------- | --------------------------------------------------------------------------- |
| `value`    | `string`    | unique in the list                                                          |
| `label`    | `ReactNode` | the name; typing letters searches in its text                               |
| `icon`     | `ReactNode` | before the name                                                             |
| `trail`    | `ReactNode` | a number, a date or a word at the end; no button, a row is read as one text |
| `disabled` | `boolean`   | dimmed; a click, a range and Ctrl + A leave it as it is                     |

`ListboxGroup` is `{ label: string, options: readonly ListboxOption[] }`.

`ref`, `id` and every other `<div>` prop reach the element with `role="listbox"`. Listbox takes no `className`, `style` or `children`.

## Rendered attributes

`<div data-component="listbox" data-listbox="plain|track" data-scrolls data-size data-sliding>`, for a track also `data-recipe="surface" data-level="sunken" data-surface="track"`. Inside, in a `ScrollArea` when `maxHeight` is set, `<div role="listbox" data-slot="rows">` with the hover pill, the pill of a single choice, one `<span data-slot="block">` for every run of chosen rows and the rows: `<div role="option" data-slot="option" data-recipe="row" data-option aria-selected>`. A group is `<div role="group" data-slot="group">` with `display: contents`, so all rows share one grid.

## Behaviour

- One chosen row is a pill that slides to the next choice, also with `multiple`. Two and more are blocks: every run of chosen neighbours is one element placed by the lines of the grid, so there is no joint between the rows at any zoom and nothing is measured. The name of a group ends a run.
- With `multiple` the arrows choose the row they reach, Shift with an arrow or a click makes the range longer or shorter from the row where it began, and Ctrl moves or adds without losing the rest. On macOS ⌘ takes the place of Ctrl.
- A finger has no Ctrl, so in a `multiple` list a tap adds or removes one row.
- The weak pill follows the pointer and the focus. Over a chosen block it shows which row a click would change; in a track it passes under it.
- With `maxHeight` the list opens with the chosen row in sight, and the bar lies beside the rows.
- Directly in a card, a popover or a dialog the rows reach into the padding, so their text stays in line with the title.
- Listbox is not a form field. In a form use `Select`, `Radio` or `Checkbox`.

## Overflow

A row is one line. A long name ends with an ellipsis and is in the browser tooltip; the text at the end gets shorter before the name has less than 12 characters.

## Example

```tsx
import { Listbox } from '@mattymroz/tessera/listbox'

const PAGES = Array.from({ length: 48 }, (_, index) => ({ value: String(index + 1), label: `Page ${index + 1}` }))

<Listbox aria-label="Voice" options={[{ label: 'English', options: [{ value: 'ava', label: 'Ava', trail: 'Calm' }] }]} defaultValue="ava" />
<Listbox aria-label="Pages" multiple options={PAGES} value={pages} onValueChange={setPages} maxHeight={320} />
```

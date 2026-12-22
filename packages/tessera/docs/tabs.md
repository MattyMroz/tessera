# Tabs

A few views in one place, one shown at a time. In the default look the chosen tab and its panel are one sheet, like a folder, and tabs can be closed as in an editor. The keyboard, the ids and the panels come from Base UI `Tabs`; sliding, closing and scrolling are Tessera's own. Import: `@mattymroz/tessera/tabs`.

## Props

`Tabs` needs `value` or `defaultValue`:

| Prop            | Type                                             | Default    | Notes                                                                                                              |
| --------------- | ------------------------------------------------ | ---------- | ------------------------------------------------------------------------------------------------------------------ |
| `variant`       | `'folder' \| 'folder-bare' \| 'track' \| 'line'` | `'folder'` | a tab joined to its sheet with or without a line, a raised pill in a sunken track, or a line under the chosen name |
| `defaultValue`  | `string`                                         | —          | the tab shown first                                                                                                |
| `value`         | `string`                                         | —          | controlled tab                                                                                                     |
| `onValueChange` | `(value: string) => void`                        | —          | called with the new tab, also when the neighbour of a closed tab takes over                                        |
| `size`          | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`           | inherited  | sets `data-size` on the root, so the tabs, the sheet and the controls in it share one size                         |
| `children`      | `ReactNode`                                      | —          | one `TabsList`, then anything that stands beside it (a button that opens a file), then a `TabPanel` for each tab   |

`TabsList`:

| Prop         | Type                                        | Default   | Notes                            |
| ------------ | ------------------------------------------- | --------- | -------------------------------- |
| `aria-label` | `string`                                    | required  | name of the list of tabs         |
| `sliding`    | `'stretch' \| 'glide' \| 'bounce' \| 'off'` | inherited | how the pill or the line travels |

`Tab`:

| Prop       | Type         | Default  | Notes                                                                                              |
| ---------- | ------------ | -------- | -------------------------------------------------------------------------------------------------- |
| `value`    | `string`     | required | the panel it shows                                                                                 |
| `icon`     | `ReactNode`  | —        | icon before the name                                                                               |
| `onClose`  | `() => void` | —        | shows the cross; the cross, the middle button and Delete call it, and the consumer removes the tab |
| `dirty`    | `boolean`    | —        | a dot in the place of the cross; `false` keeps the place empty when the tab cannot be closed       |
| `disabled` | `boolean`    | `false`  | the tab cannot be chosen or closed                                                                 |
| `children` | `ReactNode`  | required | the name                                                                                           |

`TabPanel` takes `value` and the native `<div>` props except `className` and `style`. A `TabsList` outside `Tabs` throws while rendering.

## Rendered attributes

- `<div data-component="tabs" data-layout="folder">` around the list and the panels.
- The list is `<div role="tablist" data-slot="list" data-recipe="surface" data-surface="line">`, or `data-surface="track"`, with the hover pill and then the chosen pill (`data-variant="folder"`, `"raised"` or `"line"`) before the tabs. `data-cut-start` and `data-cut-end` say on which side tabs are hidden.
- The folder pill has two feet (`data-slot="foot"`), each with a leg and an arc. It carries `data-flush-left` or `data-flush-right` while the tab stands at the edge of its sheet, and the sheet drops the radius of that corner.
- The sheet is the panel with `data-recipe="surface" data-variant="sheet"`.
- A tab is `<button role="tab" data-recipe="control" data-variant="tab" data-focus="inset">` with `data-slot="icon"` and `data-slot="label"`. A tab with `onClose` is a `<div role="tab" aria-keyshortcuts="Delete">`, because its cross (`data-slot="close"`, hidden from a screen reader) cannot stand in a button.

## Behaviour

- Left and Right move the focus, Home and End jump to the first and the last tab, Enter, Space and a click choose. The list is one tab stop.
- After a tab closes, the next one takes the choice and the focus, after the last one the previous; a disabled tab is skipped. Closing another tab leaves the choice, the focus and the scroll alone.
- Only the shown panel is mounted. A panel that has to keep its state sets `keepMounted`.
- The pill is as wide as its tab, so it changes its width on the way; the hover pill hides on the chosen tab.
- Near the edge of the sheet the foot slides down, so that its arc and the corner of the sheet touch at every distance.

## Overflow

A long list scrolls sideways with the wheel, the trackpad or a finger, fades where tabs are hidden and brings the chosen tab into view. A name is never cut.

## Example

```tsx
import { Tab, TabPanel, Tabs, TabsList } from '@mattymroz/tessera/tabs'

<Tabs defaultValue="notes">
  <TabsList aria-label="Drawing">
    <Tab value="notes">Notes</Tab>
    <Tab value="files">Files</Tab>
  </TabsList>
  <TabPanel value="notes">Move the door 20 cm to the left.</TabPanel>
  <TabPanel value="files">ground-floor.dwg</TabPanel>
</Tabs>
```

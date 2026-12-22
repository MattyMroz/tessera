# Tabs

A few views in one place, one shown at a time, with a pill or a line that slides to the chosen tab. The keyboard, the ids and the panels come from Base UI `Tabs`; the sliding is Tessera's own. Import: `@mattymroz/tessera/tabs`.

## Props

`Tabs`:

| Prop            | Type                                             | Default    | Notes                                                                                                              |
| --------------- | ------------------------------------------------ | ---------- | ------------------------------------------------------------------------------------------------------------------ |
| `variant`       | `'folder' \| 'folder-bare' \| 'track' \| 'line'` | `'folder'` | a tab joined to its sheet with or without a line, a raised pill in a sunken track, or a line under the chosen name |
| `defaultValue`  | `string`                                         | required   | the tab shown first                                                                                                |
| `value`         | `string`                                         | —          | controlled tab                                                                                                     |
| `onValueChange` | `(value: string) => void`                        | —          | called with the new tab                                                                                            |
| `children`      | `ReactNode`                                      | —          | one `TabsList` and a `TabPanel` for each tab                                                                       |

`TabsList`:

| Prop         | Type     | Default  | Notes                    |
| ------------ | -------- | -------- | ------------------------ |
| `aria-label` | `string` | required | name of the list of tabs |

| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | inherited | sets `data-size` on the list |
| `sliding` | `'stretch' \| 'glide' \| 'bounce' \| 'off'` | inherited | how the pill or the line travels |

`Tab`:

| Prop       | Type        | Default  | Notes                    |
| ---------- | ----------- | -------- | ------------------------ |
| `value`    | `string`    | required | the panel it shows       |
| `icon`     | `ReactNode` | —        | icon before the name     |
| `disabled` | `boolean`   | `false`  | the tab cannot be chosen |
| `children` | `ReactNode` | required | the name                 |

`TabPanel` takes `value` and the native `<div>` props except `className` and `style`. A `TabsList` outside `Tabs` throws while rendering.

## Rendered attributes

- `<div data-component="tabs">` around the list and the panels.
- The list is `<div role="tablist" data-slot="list" data-recipe="surface" data-surface="track">`, or `data-surface="line"`, with the hover pill and then the chosen pill (`data-variant="folder"`, `"raised"` or `"line"`) before the tabs. The folder pill has two feet (`data-slot="foot"`), the outward curves at its base, and its sheet is the panel with `data-recipe="surface" data-variant="sheet"`.
- A tab is `<button role="tab" data-recipe="control" data-variant="tab" data-focus="inset">` with `data-slot="icon"` and `data-slot="label"`; the panel is `<div role="tabpanel" data-slot="panel">`.

## Behaviour

- Left and Right move the focus, Home and End jump to the first and the last tab, Enter, Space and a click choose. The list is one tab stop.
- Only the shown panel is mounted. A panel that has to keep its state sets `keepMounted`.
- The pill is as wide as its tab, so it changes its width on the way; the hover pill hides on the chosen tab.

## Overflow

The tabs keep one line and cut their names with an ellipsis when the parent is too narrow.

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

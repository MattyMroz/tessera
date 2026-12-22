# Selection bar

What can be done with the chosen rows: how many there are, the actions and a button that lets them go. It comes from below with the first chosen row and leaves with the last one. The actions are the tools of a `Toolbar`, the number is a `Counter`. Import: `@mattymroz/tessera/selection-bar`.

## Props

| Prop         | Type                                                     | Default   | Notes                                                                                                                  |
| ------------ | -------------------------------------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------- |
| `aria-label` | `string`                                                 | required  | name of the bar                                                                                                        |
| `count`      | `number`                                                 | required  | how many are chosen; the bar is there while it is above 0                                                              |
| `total`      | `number`                                                 | required  | how many there are; the place of the text is kept for the widest one, so the actions never move                        |
| `label`      | `(count: number) => string`                              | required  | the text of the count, such as `3 pages`; also said by a screen reader                                                 |
| `clearLabel` | `string`                                                 | required  | name of the button that lets the choice go                                                                             |
| `onClear`    | `() => void`                                             | required  | that button, and Escape anywhere in the element around the bar                                                         |
| `children`   | `ReactNode`                                              | required  | `ToolbarButton`, `ToolbarToggle`, `ToolbarMenu`, `ToolbarSeparator`                                                    |
| `variant`    | `'bare' \| 'raised'` (the list `SELECTION_BAR_VARIANTS`) | `'bare'`  | a line of its own as wide as the place it stands in, or an island in the middle that stays at the bottom of the window |
| `rest`       | `ReactNode`                                              | —         | what stands in the place of the bar while nothing is chosen: a title, a sum, a hint                                    |
| `size`       | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                   | inherited | sets `data-size`                                                                                                       |
| `sliding`    | `'stretch' \| 'glide' \| 'bounce' \| 'off'`              | inherited | how the highlight of the actions travels                                                                               |

SelectionBar takes no `className` or `style`.

## Rendered attributes

`<div data-component="selection-bar" data-recipe="selection-bar" data-variant data-present data-size>` with `<div data-slot="rest">`, `<div data-slot="panel">` (for `raised` also `data-recipe="surface" data-level="raised"`) with `data-slot="count"` and `data-slot="tools"`, and a hidden `<span role="status" data-slot="news">`. The panel is in the DOM only while something is chosen and until it has left.

## Behaviour

- The bar keeps its own line in the layout all the time, so nothing moves when it comes. What is in `rest` gives its place in one frame and fades back in.
- It comes in `--ts-motion-duration-choice` from 60 % of its height below, and leaves in `--ts-motion-duration-hover-out` by fading. A bar called back while it leaves turns around where it is.
- `raised` is `position: sticky` while it is there: over a list longer than the window it stays at the bottom of the window, and at the end of the list it rests under the last row and covers nothing. Put it right after the list, in the same element.
- Escape lets the choice go when the focus is in the element around the bar and not in a text field. An open menu or dialog keeps its own Escape.
- The bar is one stop of the Tab key; the arrows go from action to action, as in every `Toolbar`.
- When the bar leaves with the focus in it, the focus goes back to the row it came from. When that row is gone, it goes to the row of the same list that is in the tab order.
- A screen reader hears the new count after every change.

## Overflow

In a narrow place the count stays whole and the actions scroll sideways. Give actions without `showLabel` to a bar on a phone.

## Example

```tsx
import { Listbox } from '@mattymroz/tessera/listbox'
import { SelectionBar } from '@mattymroz/tessera/selection-bar'
import { ToolbarButton } from '@mattymroz/tessera/toolbar'

<div>
  <Listbox aria-label="Pages" multiple options={pages} value={chosen} onValueChange={setChosen} />
  <SelectionBar
    variant="raised"
    aria-label="Chosen pages"
    count={chosen.length}
    total={pages.length}
    label={(count) => (count === 1 ? '1 page' : `${count} pages`)}
    clearLabel="Clear the choice"
    onClear={() => setChosen([])}
  >
    <ToolbarButton label="Delete" icon={<Trash2 />} onClick={remove} />
  </SelectionBar>
</div>
```

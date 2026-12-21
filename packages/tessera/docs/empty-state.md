# Empty state

What stands in a place that has nothing to show yet: an icon, a heading, a description and the next step, all centered. The layout is its own; the look comes from the `text` and `control` recipes, and the `empty-state` recipe adds the measure. Import: `@mattymroz/tessera/empty-state`.

## Props

| Prop          | Type                                                  | Default  | Notes                                                                          |
| ------------- | ----------------------------------------------------- | -------- | ------------------------------------------------------------------------------ |
| `title`       | `ReactNode`                                           | required | what is missing, in a few words; a `Heading`                                   |
| `level`       | `1 \| 2 \| 3 \| 4`                                    | required | the level of the heading, one below the heading above it                       |
| `description` | `ReactNode`                                           | —        | why it is empty and what to do                                                 |
| `icon`        | `ReactNode`                                           | —        | an icon of the subject, hidden from a screen reader                            |
| `actions`     | `ReactNode`                                           | —        | one or two buttons; the first one is the next step                             |
| `variant`     | `'tile' \| 'plain'` (the list `EMPTY_STATE_VARIANTS`) | `'tile'` | the icon on a soft tile as tall as an `xl` button, or a larger thin icon alone |

Every other `<div>` prop reaches the element. EmptyState takes no `className` or `style`.

## Rendered attributes

`<div data-component="empty-state" data-recipe="empty-state">` with the tile (a static `control`) or a `data-slot="icon"`, a `data-slot="text"` with the heading and the description, and `data-slot="actions"`.

## Behaviour

- Everything is centered in the width of its place; in a place taller than the content also in the height.
- The text ends at `--ts-type-measure-narrow` (36 characters), so it stays a calm column on a wide page.
- The gaps and the padding follow the density setting.
- It is not a live region. When a search empties a list, announce the result where the search stands.

## Overflow

Text wraps, and the buttons wrap to a new line when they do not fit beside each other. The label of a button wider than its place ends with an ellipsis.

## Example

```tsx
import { EmptyState } from '@mattymroz/tessera/empty-state'

<EmptyState
  icon={<BookOpen />}
  title="No chapters yet"
  level={2}
  description="Add the first chapter, or import a folder with pages."
  actions={<Button variant="solid">Add chapter</Button>}
/>
```

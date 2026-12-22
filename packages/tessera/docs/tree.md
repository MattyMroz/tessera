# Tree

A tree of folders with thin guide lines that end with a rounded elbow, and with the sliding pills of the navigation. Own code after the WAI-ARIA tree pattern, one flat list of rows of the `row` recipe. Import: `@mattymroz/tessera/tree`.

## Props

| Prop                          | Type                                                      | Default   | Notes                                                                      |
| ----------------------------- | --------------------------------------------------------- | --------- | -------------------------------------------------------------------------- |
| `aria-label`                  | `string`                                                  | required  | name of the tree                                                           |
| `nodes`                       | `readonly TreeNode[]`                                     | required  | the tree                                                                   |
| `expanded`, `defaultExpanded` | `readonly string[]`                                       | `[]`      | ids of the open nodes, controlled or uncontrolled                          |
| `onExpandedChange`            | `(expanded: readonly string[]) => void`                   | —         |                                                                            |
| `selected`, `defaultSelected` | `string \| null`                                          | `null`    | id of the chosen node, controlled or uncontrolled                          |
| `onSelectedChange`            | `(selected: string) => void`                              | —         |                                                                            |
| `lines`                       | `'elbow' \| 'straight' \| 'none'` (the list `TREE_LINES`) | `'elbow'` | guide lines: with an elbow to every row, one straight line per level, none |
| `chevron`                     | `boolean`                                                 | `false`   | a turning chevron before every row that has children                       |
| `size`                        | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                    | inherited | sets `data-size`                                                           |
| `sliding`                     | `'stretch' \| 'glide' \| 'bounce' \| 'off'`               | inherited | how the pills travel                                                       |

`TreeNode`:

| Field      | Type                  | Notes                                                                               |
| ---------- | --------------------- | ----------------------------------------------------------------------------------- |
| `id`       | `string`              | unique in the whole tree                                                            |
| `label`    | `string`              | the name; typing letters searches in it                                             |
| `icon`     | `ReactNode`           | icon before the name                                                                |
| `openIcon` | `ReactNode`           | icon of an open node                                                                |
| `trail`    | `ReactNode`           | at the end of the row: a number, a `Badge`, or a small `Button` with its own action |
| `disabled` | `boolean`             | dimmed; the arrows and the letters pass over it, it cannot be chosen or opened      |
| `children` | `readonly TreeNode[]` | nodes inside                                                                        |

Every other `<div>` prop reaches the tree. Tree takes no `className`, `style` or `children`.

## Rendered attributes

`<div role="tree" data-component="tree" data-recipe="tree" data-lines data-size data-sliding>` with two pills (`data-recipe="indicator"`, hover and active) and the visible rows one after another: `<div role="treeitem" data-slot="item" data-recipe="row" data-focus="inset">` with `aria-level`, `aria-posinset`, `aria-setsize`, `aria-expanded` (only with children) and `aria-selected`. In a row: one `data-slot="guide"` for every level above (`data-line="rail|gap|tee|end"`), `data-slot="chevron"`, `data-slot="icon"`, `data-slot="label"` and `data-slot="trail"`. A closed node keeps no rows in the DOM.

## Behaviour

- Click: chooses the row and opens or closes a node with children; a click on the chevron only opens or closes. A control in the trail keeps its own click.
- Arrow up and Arrow down go to the previous and the next visible row and stop at the ends; Home and End jump to them.
- Arrow right opens a node, and on an open one goes to its first child; Arrow left closes it, and on a closed one goes to its parent. From right to left the two are swapped.
- Enter chooses and opens or closes, Space only chooses, `*` opens every node of the level.
- Letters go to the next row that starts with them; a space right after a letter belongs to the name.
- One row is in the tab order: the last focused one, else the chosen one, else the first.
- A choice hidden in a closed parent stays chosen, and its pill comes back with the row.
- Choosing another row draws again only the two rows that change.

## Overflow

A row is one line: a long name ends with an ellipsis and the text at the end stays whole. When that text alone is wider than the row, it ends with an ellipsis too. The tree has no scrolling of its own; put it in a scroll area.

## Example

```tsx
import { Tree } from '@mattymroz/tessera/tree'

const FOLDERS = [
  { id: 'brand', label: 'Brand', trail: 24, icon: <Folder />, openIcon: <FolderOpen />, children: [{ id: 'logo', label: 'Logo', trail: 6, icon: <Folder /> }] },
  { id: 'archive', label: 'Archive', trail: 31, icon: <Folder /> },
]

<Tree aria-label="Folders" nodes={FOLDERS} defaultExpanded={['brand']} selected={folder} onSelectedChange={setFolder} />
```

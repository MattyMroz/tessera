# Table

Rows and columns of facts to compare: a native `<table>` in a rounded frame that scrolls sideways when the columns do not fit. Import: `@mattymroz/tessera/table`.

## Props

Every part takes the native props of its element except `className` and `style`.

| Part          | Element   | Own props                                                                                   |
| ------------- | --------- | ------------------------------------------------------------------------------------------- |
| `Table`       | `<table>` | `aria-label` (`string`, required): names the table and the area that scrolls                |
| `TableHead`   | `<thead>` | —                                                                                           |
| `TableBody`   | `<tbody>` | —                                                                                           |
| `TableRow`    | `<tr>`    | —                                                                                           |
| `TableHeader` | `<th>`    | `scope` (default `'col'`), `numeric` like the cells under it                                |
| `TableCell`   | `<td>`    | `numeric` (`boolean`, default `false`): digits of equal width, set to the end of the column |

## Rendered attributes

`<div role="region" tabindex="0" data-recipe="table" data-focus="outer">` around `<table data-slot="grid">`; the parts carry `data-slot="head"`, `body`, `row`, `column` and `cell`, a numeric cell also `data-numeric`.

## Behaviour

- The frame is a tab stop, so a table wider than its parent scrolls with the arrow keys.
- A row has no hover and no selection: a list of things to pick is a job for Tree, Menu or Nav.
- Words are never cut into letters to save width: the columns keep their longest word and the frame scrolls.

## Example

```tsx
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@mattymroz/tessera/table'

<Table aria-label="Invoices">
  <TableHead>
    <TableRow>
      <TableHeader>Client</TableHeader>
      <TableHeader>Amount</TableHeader>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell>North Studio</TableCell>
      <TableCell numeric>$1,240</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

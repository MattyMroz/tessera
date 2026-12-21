# Accordion

A stack of titles that open the content under them, one at a time or several. The state, the ids and the panels come from Base UI `Accordion`; the sliding highlight is Tessera's own. Import: `@mattymroz/tessera/accordion`.

## Props

`Accordion`:

| Prop               | Type                                        | Default   | Notes                                                                                                     |
| ------------------ | ------------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------- |
| `level`            | `1 \| 2 \| 3 \| 4`                          | required  | heading level of the titles, one below the heading above them                                             |
| `multiple`         | `boolean`                                   | `false`   | lets several sections stay open; without it, opening one closes the other                                 |
| `value`            | `string[]`                                  | —         | controlled open sections                                                                                  |
| `defaultValue`     | `string[]`                                  | `[]`      | sections open at the start                                                                                |
| `onValueChange`    | `(value: string[]) => void`                 | —         | called with the open sections after every change                                                          |
| `variant`          | `'plain' \| 'lines' \| 'card'`              | `'plain'` | space between the sections, a line between them, or one raised card around them                           |
| `hiddenUntilFound` | `boolean`                                   | `false`   | keeps closed content in the page (`hidden="until-found"`), so the search of the browser opens its section |
| `keepMounted`      | `boolean`                                   | `false`   | keeps closed content mounted                                                                              |
| `disabled`         | `boolean`                                   | `false`   | disables every section                                                                                    |
| `size`             | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`      | inherited | sets `data-size`: the height of a title and the size of all text                                          |
| `sliding`          | `'stretch' \| 'glide' \| 'bounce' \| 'off'` | inherited | how the highlight travels                                                                                 |

`AccordionItem`:

| Prop       | Type        | Default  | Notes                                      |
| ---------- | ----------- | -------- | ------------------------------------------ |
| `value`    | `string`    | required | tells the sections apart                   |
| `title`    | `ReactNode` | required | the title; a long one wraps                |
| `icon`     | `ReactNode` | —        | icon before the title                      |
| `trail`    | `ReactNode` | —        | a count or a badge before the arrow        |
| `disabled` | `boolean`   | `false`  | dims the title; the section stays as it is |
| `children` | `ReactNode` | required | the content                                |

## Rendered attributes

`<div data-component="accordion" data-variant>` (with `card` also `data-recipe="surface" data-content="controls"`) › the highlight › for every section `<div data-recipe="accordion">` › `<h1–h4 data-slot="header">` › `<button data-recipe="row" data-slot="trigger" data-focus="inset" aria-expanded>`, then `<div role="region" data-slot="panel">` while it is open.

## Behaviour

- The height changes in one frame. The content of an opened section fades in over `--ts-motion-duration-scene` (250 ms) while the arrow makes half a turn; a closed section is gone at once.
- The highlight slides between the titles, also with the keyboard. When a section above the pressed title closes, the highlight moves with the title in the same frame.
- Every title is a tab stop; Enter and Space open and close.
- Plain text in a section is gray; labels of fields, checkboxes and switches keep the color of text.

## Example

```tsx
import { Accordion, AccordionItem } from '@mattymroz/tessera/accordion'

<Accordion level={3} defaultValue={['returns']}>
  <AccordionItem value="shipping" title="How long does shipping take?">Two or three working days.</AccordionItem>
  <AccordionItem value="returns" title="Can I return an open box?">Yes, within 30 days.</AccordionItem>
</Accordion>
```

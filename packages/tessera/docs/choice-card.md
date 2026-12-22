# Choice card

A choice whose options need a sentence, a price or a picture: one of many on the Base UI `RadioGroup` and `Radio`, or several on `CheckboxGroup` and `Checkbox`. Import: `@mattymroz/tessera/choice-card`.

## Props

`ChoiceCardGroup`:

| Prop                            | Type                                                          | Default   | Notes                                                                                                                                                    |
| ------------------------------- | ------------------------------------------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `multiple`                      | `boolean`                                                     | `false`   | several cards at once; the value is then `string[]`                                                                                                      |
| `value`, `defaultValue`         | `string` or `string[]`                                        | —         | controlled or starting choice                                                                                                                            |
| `onValueChange`                 | `(value) => void`                                             | —         | the new choice                                                                                                                                           |
| `variant`                       | `'cut' \| 'row' \| 'slide'` (the list `CHOICE_CARD_VARIANTS`) | `'cut'`   | `cut`: the corner is cut around the mark; `row`: the mark beside the title; `slide`: no marks, a plate slides between the cards, only without `multiple` |
| `columns`                       | `1 \| 2 \| 3 \| 4`                                            | `1`       | cards side by side; under the narrow container width (400 px) always one column                                                                          |
| `size`                          | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                        | inherited | letters and mark; the padding belongs to the density, as in `Card`                                                                                       |
| `sliding`                       | `'stretch' \| 'glide' \| 'bounce' \| 'off'`                   | inherited | how the plate travels; only for `slide`                                                                                                                  |
| `aria-label`, `aria-labelledby` | `string`                                                      | —         | the name of the group; inside a `Field` its label names it                                                                                               |
| `name`, `required`, `disabled`  | `string`, `boolean`, `boolean`                                | —         | `required` only without `multiple`                                                                                                                       |

`ChoiceCard`:

| Prop          | Type        | Default | Notes                                                      |
| ------------- | ----------- | ------- | ---------------------------------------------------------- |
| `value`       | `string`    | —       | required                                                   |
| `title`       | `ReactNode` | —       | the name of the option, also for a screen reader; required |
| `description` | `ReactNode` | —       | read as the description of the option                      |
| `trail`       | `ReactNode` | —       | a price or another short fact at the end                   |
| `media`       | `ReactNode` | —       | a picture over the text, from edge to edge                 |
| `disabled`    | `boolean`   | `false` |                                                            |

Neither takes `className`, `style` or `render`.

## Rendered attributes

`<div role="radiogroup">` or `<div role="group">` with `data-component="choice-card"` and `data-columns`; with `slide` it is also the `surface` recipe with `data-surface="track"` and holds two pills. Each card is `<label data-slot="choice" data-recipe="choice-card" data-variant>` with `data-cut="start"` for `cut`. Inside: the plate (`data-slot="plate"`, with the raised plate `rise` in it), the picture, the mark (`<span role="radio">` or `<span role="checkbox">`, the `box` part of the `control` recipe; with `slide` a plain `data-slot="target"` over the whole card), the head with title and trail, the description.

## Behaviour

- The whole card is the target. The mark carries the role; its name is the title, its description the trail and the description.
- Look: a card is a quiet fill with the steps of the `state` pillar. The chosen one is a raised surface that fades in over 150 ms. There is no outline.
- Cut corner: the radius, the place of the mark and the two small arcs come from the `data-cut` outputs of the `shape` pillar (`--ts-shape-cut-*`); the plate and the picture share one mask and the shadow follows the shape. With `dir="rtl"` the plate is mirrored and the picture is not.
- Marks: a dot for one choice, a check for several. In the cut corner both are round, because the cut is a circle.
- Press: the whole card and its mark press by the scale of the `motion` pillar. In `slide` nothing presses, because the pill is pinned to the card.
- Focus: the ring stands around the whole card with its mark; in `slide` inside the plate.
- With a coarse pointer the mark is 24 px and the cut grows with it.
- In forced colors every card has an outline, the chosen one in the highlight color.

## Overflow

Title and description wrap. The trail stays on one line while the title keeps its least measure (12 characters), then moves under it; opposite a cut corner it wraps beside the mark.

## Example

```tsx
import { ChoiceCard, ChoiceCardGroup } from '@mattymroz/tessera/choice-card'

<ChoiceCardGroup multiple aria-label="Extras" columns={2} defaultValue={['warranty']}>
  <ChoiceCard value="warranty" title="Extended warranty" description="Two more years of free repairs" trail="$49" />
  <ChoiceCard value="pickup" title="Pickup" description="A courier takes the old device" trail="$12" />
</ChoiceCardGroup>
```

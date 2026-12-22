# Expandable text

A long text that shows its first lines and opens on request. A short one has no button at all. Import: `@mattymroz/tessera/expandable-text`.

## Props

Takes every native `<div>` prop except `className` and `style`, and:

- `lines` (`number`, required): how many lines are shown at first.
- `moreLabel`, `lessLabel` (`string`, required): the two words of the button.
- `defaultOpen` (`boolean`, default `false`): starts with the whole text.

## Rendered attributes

`<div data-component="expandable-text" data-recipe="expandable-text">` with the text in `data-slot="text"` (`data-open`, `data-cut`) and the button in `data-slot="action"`, with `aria-expanded` and `aria-controls`.

## Behaviour

- The button appears only when the text does not fit in `lines`, measured again when the width changes.
- The last line fades out, so it is clear that there is more. The whole text stays in the page for a search and for a screen reader.
- It opens in one frame, because a growing height would move the page under the eye.

## Overflow

A long word breaks inside the text.

## Example

```tsx
import { ExpandableText } from '@mattymroz/tessera/expandable-text'

<ExpandableText lines={3} moreLabel="Show more" lessLabel="Show less">{description}</ExpandableText>
```

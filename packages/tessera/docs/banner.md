# Banner

One line of news for the whole page, with one thing to do and a way to close it. Import: `@mattymroz/tessera/banner`.

## Props

Takes every native `<div>` prop except `className`, `style` and `role`, and:

- `aria-label` (`string`, required): names the region for a screen reader.
- `variant` (`'island' | 'edge'`, default `'island'`): a rounded panel, or a bar without corners.
- `icon` (`ReactNode`): a sign before the text.
- `action` (`ReactNode`): one `Button`.
- `onDismiss` (`() => void`) with `dismissLabel` (`string`): a cross and its name, always together.

## Rendered attributes

`<div role="region" data-component="banner" data-recipe="banner" data-variant>` with `data-slot="icon"`, `data-slot="message"` and `data-slot="controls"`.

## Behaviour

- The page keeps the state: after `onDismiss` it stops rendering the banner and remembers it.
- It has no tone. A mistake or a warning is an [Alert](alert.md), the result of an action is a [Toast](toast.md).

## Overflow

On a narrow page the buttons go under the text.

## Example

```tsx
import { Banner } from '@mattymroz/tessera/banner'
import { Button } from '@mattymroz/tessera/button'

<Banner aria-label="News" action={<Button variant="raised">See what is new</Button>} dismissLabel="Close the news" onDismiss={close}>
  Voices are here: every chapter can be listened to.
</Banner>
```

# Stepper

The steps of a process, in a row or in a column, and `Timeline`, the same column for events with dates. Import: `@mattymroz/tessera/stepper`.

## Props

`Stepper`:

| Prop            | Type                                                                                  | Default        | Notes                                                                                  |
| --------------- | ------------------------------------------------------------------------------------- | -------------- | -------------------------------------------------------------------------------------- |
| `aria-label`    | `string`                                                                              | required       | name of the process                                                                    |
| `steps`         | `{ label: ReactNode; description?: ReactNode; icon?: ReactNode; failed?: boolean }[]` | required       | an icon takes the place of the number                                                  |
| `value`         | `number`                                                                              | required       | index of the open step; the number of steps when all of them are done                  |
| `reached`       | `number`                                                                              | `value`        | index of the furthest step reached, so the steps after an opened earlier one stay done |
| `onValueChange` | `(value: number) => void`                                                             | —              | makes every reached step a button and the stepper a `nav`                              |
| `stateLabels`   | `Record<'done' \| 'current' \| 'error' \| 'upcoming', string>`                        | required       | the state of a step in words, for a screen reader (the list `STEP_STATES`)             |
| `countLabel`    | `(at: number, count: number) => string`                                               | required       | the place in words, shown in a narrow container: “2 of 5”                              |
| `variant`       | `'marks' \| 'bars'` (the list `STEPPER_VARIANTS`)                                     | `'marks'`      | numbered marks joined by lines, or one bar per step                                    |
| `orientation`   | `'horizontal' \| 'vertical'`                                                          | `'horizontal'` | bars are always in a row                                                               |
| `size`          | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                                | inherited      | a mark is as tall as a button of the same size                                         |
| `sliding`       | `'stretch' \| 'glide' \| 'bounce' \| 'off'`                                           | inherited      | how the dark mark travels                                                              |

`Timeline` takes every native `<ol>` prop except `className` and `style`, and `size`. `TimelineItem`:

| Prop          | Type                                                                    | Default  | Notes                                                    |
| ------------- | ----------------------------------------------------------------------- | -------- | -------------------------------------------------------- |
| `title`       | `ReactNode`                                                             | required | what happened                                            |
| `description` | `ReactNode`                                                             | —        | gray text under it                                       |
| `time`        | `ReactNode`                                                             | —        | when, at the end of the title line, in a `<time>`        |
| `dateTime`    | `string`                                                                | —        | the same moment for a machine                            |
| `icon`        | `ReactNode`                                                             | —        | an icon on a soft plate                                  |
| `media`       | `ReactNode`                                                             | —        | an `Avatar` instead of an icon; without both a dot stays |
| `tone`        | `'neutral' \| 'accent' \| 'danger' \| 'success' \| 'warning' \| 'info'` | —        | color of the icon or the dot                             |

## Rendered attributes

- `<nav>` or `<div role="group">` with `data-component="stepper" data-recipe="stepper" data-variant data-orientation data-long data-size data-sliding`, a `data-slot="lane"` with two pills and an `<ol data-slot="steps">`, and a `data-slot="summary"` in a row.
- A step is `<li data-slot="step" data-state="done|current|error|upcoming" data-passed aria-current="step">`: a `data-slot="mark"` (`role="img"` named by the state) with its number, its number in the color on the pill and a check, a `data-slot="line"` with its `fill`, and the texts. A reached step has a `<button data-slot="target">` over it, named by its label and its state. It carries `data-press`, the mark of a part that draws its own press: `src/behavior/press.ts` sets `data-pressing` on it, and the recipe squeezes the mark.

## Behaviour

- One dark mark is the open step. It is the `solid` pill of `src/sliding/`: it stretches over the line to the next mark, the line fills behind it (`--ts-motion-duration-fill`), and the number lights up when it lands. In a column it travels rigidly.
- A done step shows a check, an upcoming one its number in gray, a failed one an exclamation mark; a failed open step is filled with the danger color. The shape says it, the color only repeats it.
- The whole step is the target of its button. The button stays while the step is open, so the keyboard does not lose its place.
- Steps never touch: a step is at least 2.5 marks wide and a long row wraps.
- In a container narrower than 400 px the names under the marks give way to one line: the place, the name and the description of the open step. More than six steps leave only that line.
- In forced colors the marks get outlines and the open step is `Highlight`.

## Overflow

Names and descriptions wrap under their mark; a long word breaks. In a timeline the time goes under the title when it does not fit beside it.

## Example

```tsx
import { Stepper, Timeline, TimelineItem } from '@mattymroz/tessera/stepper'

<Stepper
  aria-label="Order"
  steps={[{ label: 'Cart' }, { label: 'Address' }, { label: 'Payment' }]}
  value={step}
  onValueChange={setStep}
  stateLabels={{ done: 'Done', current: 'You are here', error: 'Needs a fix', upcoming: 'Not started' }}
  countLabel={(at, count) => `${at} of ${count}`}
/>
<Timeline aria-label="History">
  <TimelineItem title="Published" time="Today, 14:02" dateTime="2026-12-22T14:02" tone="success" />
</Timeline>
```

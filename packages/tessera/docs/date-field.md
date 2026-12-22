# Date field

A date typed part by part or chosen from a calendar: one day, a day with a time (`DateField`) or a range (`DateRangeField`). Own code: Base UI has no date field. The value goes through `Field.Control` of Base UI, the popup is its `Popover`, the days are [calendar.md](calendar.md), the times are [listbox.md](listbox.md). Import: `@mattymroz/tessera/date-field`.

## Props

Both components take:

| Prop                                                                                                                  | Type                                                                 | Default   | Notes                                                                                                                                              |
| --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `locale`                                                                                                              | `string`                                                             | required  | order of the parts, their separators, names and blanks (`mm/dd/yyyy`, `dd.mm.rrrr`), the clock with 12 or 24 hours, and everything in the calendar |
| `labels`                                                                                                              | `{ open, previous, next, choose }`, for a range also `from` and `to` | required  | words for a screen reader: the button of the popup, then the three of `Calendar`; not needed with `calendar={false}`                               |
| `variant`                                                                                                             | `'field' \| 'button'` (the list `DATE_FIELD_VARIANTS`)               | `'field'` | parts to type in with a button at the end, or one button with the whole date, as in `Select`                                                       |
| `placeholder`                                                                                                         | `string`                                                             | —         | text of an empty `button`, required by it; an empty `field` shows the blanks of the locale                                                         |
| `clearLabel`                                                                                                          | `string`                                                             | —         | adds a button with this text to the popup, which empties the field                                                                                 |
| `min`, `max`, `isDisabled`, `weekStart`, `weekLabel`, `today`                                                         |                                                                      | —         | as in `Calendar`                                                                                                                                   |
| `onOpenChange`                                                                                                        | `(open: boolean) => void`                                            | —         | called when the popup opens and closes                                                                                                             |
| `size`                                                                                                                | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                               | inherited | height of the field, the same scale as `Input`; the popup takes the same size                                                                      |
| `sliding`                                                                                                             | `'stretch' \| 'glide' \| 'bounce' \| 'off'`                          | inherited | how the plates travel                                                                                                                              |
| `id`, `name`, `required`, `readOnly`, `disabled`, `aria-label`, `aria-labelledby`, `aria-describedby`, `aria-invalid` |                                                                      | —         | as in `Input`; inside a `Field` the name, the hint and the error come from it                                                                      |

| Component        | `value`, `defaultValue`                                              | `onValueChange`                     | More                                                                                                                                                                                                   |
| ---------------- | -------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `DateField`      | `string`: `2026-12-24`, with a time `2026-12-24T14:30`, `''` is none | `(value: string) => void`           | `timeLabel: string` adds the hour and the minutes and names the list of times, `timeStep: number` is the distance between them (15 minutes); `calendar={false}` leaves out the calendar and its button |
| `DateRangeField` | `readonly [from: string, to: string] \| null`                        | `(value: DateSpan \| null) => void` | `presets: readonly { label: string; value: DateSpan }[]` with `presetsLabel: string`: ready periods beside the calendar                                                                                |

`onValueChange` is called when a whole date is there, and with `''` or `null` when a part of it is taken away. No `className`, `style` or `render`.

## Behaviour

- A typed number passes the focus on as soon as nothing more can follow: `5` in a month at once, `1` after a second digit or a separator. A year shows as `0002`, `0020`, `0202`, `2026`, and `26` becomes `2026` on leaving. A day never outgrows its month, and February 29 waits until the year is whole.
- A pasted date is read in the order of the locale or as ISO, copying takes the whole date in the form of the locale. The digits of other alphabets are read and written as 0–9.
- Nothing moves while the parts are filled: every part has the width of its digits, the blanks are set in the monospaced face, and a `button` keeps room for the widest date of the year.
- One day closes the popup. With a time the popup shows the day and the list of times side by side; a day without a time takes the next step after now, and choosing the time closes the popup.
- A range opens two months. After the first click the field shows the new start and waits for the end; Escape brings the old range back. Ends typed in the wrong order have no value and are marked until the focus leaves the field, then they change places.
- After a choice in the popup the changed parts roll like the value of a `Select`. Typing never animates.
- A day outside of `min` and `max` or off stays in the field and is marked as invalid. The hidden control is a native date input, so in a `Field` an empty `<FieldError />` shows the message of the browser for `required`, `min` and `max`.
- In a form the value is sent under `name`, a range as `2026-12-24/2027-01-06`.

## Rendered attributes

`<div data-component="date-field" data-recipe="date-field" data-variant="field|button" data-kind="day|time|range" data-size>`. A field is `<div role="group" data-slot="field" data-recipe="control" data-variant="field">` with the parts in a `data-slot="viewport"`, the hidden input and the button. Every date is a `data-slot="parts"`, in a range with `role="group"` and a name, and every part is `<input role="spinbutton">` in a `data-slot="part"`. A button is one `Button` with the hidden input beside it (`data-slot="proxy"`). The popup holds `data-variant="panel"` with `data-slot="choices"` and `data-slot="foot"`.

## Keyboard

Left and right go between the parts, in a date read from the right the other way round. Up and down change a part by one and go around at the ends, Page Up and Page Down by 10 years, 3 months, 7 days, 6 hours or 15 minutes, Home and End take the first and the last value of every part but the year. Backspace and Delete empty a part, Backspace in an empty one goes back. Alt with the down arrow opens the calendar on the chosen day. The first letter of AM or PM chooses it. In the popup the keys are those of `Calendar` and `Listbox`; Escape closes it and gives the focus back.

## Overflow

Never wider than its parent. A single date without a time gives way last: beside a label it is the label that wraps. When there is still too little room the parts scroll to the focused one and fade at the end; a button ends with an ellipsis. In a container narrower than 400 px the popup is one column: the periods, one month, the times.

## Example

```tsx
import { DateField, DateRangeField, type DateFieldLabels } from '@mattymroz/tessera/date-field'

const LABELS: DateFieldLabels = { open: 'Open the calendar', previous: 'Previous', next: 'Next', choose: 'choose a month' }

<Field>
  <FieldLabel>Starts</FieldLabel>
  <DateField locale="en-US" labels={LABELS} timeLabel="Time" value={start} onValueChange={setStart} />
</Field>
<DateRangeField
  variant="button"
  aria-label="Period"
  placeholder="Choose a period"
  locale="en-US"
  labels={{ ...LABELS, from: 'From', to: 'To' }}
  presetsLabel="Periods"
  presets={[{ label: 'Last 7 days', value: lastWeek }]}
  value={period}
  onValueChange={setPeriod}
/>
```

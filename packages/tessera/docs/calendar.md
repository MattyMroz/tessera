# Calendar

A sheet of a month to choose one day (`Calendar`) or a span of days (`CalendarRange`). Own code: Base UI has no calendar. The plates come from the sliding engine (`usePill`, `Pill`), the arrows and the title are `Button`. Import: `@mattymroz/tessera/calendar`.

## Props

Both components take:

| Prop            | Type                                                 | Default              | Notes                                                                                                                |
| --------------- | ---------------------------------------------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `locale`        | `string`                                             | required             | names of months and days, digits, and the first day of the week, all from `Intl`                                     |
| `labels`        | `{ previous: string; next: string; choose: string }` | required             | words for a screen reader: an arrow reads `Previous, November 2026`, the title reads `December 2026, choose a month` |
| `min`, `max`    | `string`                                             | —                    | the first and the last day that can be chosen; the arrows stop there                                                 |
| `isDisabled`    | `(day: string) => boolean`                           | —                    | days off, such as weekends; the keyboard still goes over them                                                        |
| `months`        | `1 \| 2`                                             | `1`                  | sheets side by side                                                                                                  |
| `weekLabel`     | `string`                                             | —                    | turns the column of week numbers on and is its heading                                                               |
| `weekStart`     | `0`–`6` (Sunday is `0`)                              | from `locale`        | first day of the week                                                                                                |
| `defaultMonth`  | `string` (`YYYY-MM`)                                 | the month of a value | the month shown at first; without it and without a value it is the month of `today`                                  |
| `onMonthChange` | `(month: string) => void`                            | —                    | called when the first sheet turns to another month                                                                   |
| `today`         | `string`                                             | the device clock     | the day with the dot                                                                                                 |
| `size`          | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`               | inherited            | a day is as tall as a button of the same size; for touch take `xl`, its cells are 44 px                              |
| `sliding`       | `'stretch' \| 'glide' \| 'bounce' \| 'off'`          | inherited            | how the plates travel                                                                                                |
| `aria-label`    | `string`                                             | —                    | name of the whole calendar; every sheet has the name of its month anyway                                             |

| Component       | `value`, `defaultValue`                       | `onValueChange`                            | More                                                                                                               |
| --------------- | --------------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `Calendar`      | `string \| null`                              | `(value: string) => void`                  |                                                                                                                    |
| `CalendarRange` | `readonly [from: string, to: string] \| null` | `(value: CalendarSpan) => void`, both ends | `onStartChange: (start: string \| null) => void`: the first day is chosen and the last one is awaited, then `null` |

No `className`, `style` or `render`.

## Days

A day is the text `YYYY-MM-DD`, a month is `YYYY-MM`. There is no `Date` in the API, so a day never moves by a time zone. The calendar is Gregorian from year 1 to 9999. Week numbers follow ISO 8601 when the week starts on Monday; otherwise the first week is the one with January 1.

## Behaviour

- Every sheet has six weeks, so no month is taller than another. The months of a year and the twelve years of the quick choice stand in the same square, so nothing below moves.
- The title opens the months of the year, and pressed again twelve years. Choosing a year goes back to its months, choosing a month to its days.
- One day: the black plate flies to the chosen day, and the number changes its color in the moment in which the plate covers or uncovers it.
- A range: the first press starts it, the second one ends it, in any order. While the end is awaited the days up to the pointer are covered. Escape gives up and brings the previous range back.
- The days of a range are covered by one shape per week, from the middle of the first plate to the middle of the last one, so it has no joints at any zoom.
- With one sheet the days of the neighbouring months are lighter in weight and color, still readable (4.5:1), and can be chosen; the sheet turns to them. With two sheets they are left out, because one day would stand in two places.
- Two sheets stand side by side, and one under another when the parent is too narrow. In a container narrower than 400 px only the first one is left, with both arrows.
- Without a value, `defaultMonth` and `today` the month is known only in the browser, so the server sends the calendar hidden and in its full size.

## Rendered attributes

`<div data-component="calendar" data-recipe="calendar" data-weeks data-pending data-size>`. Inside `data-slot="viewport"` one `data-slot="month"` for every sheet: the `data-slot="header"` with two `data-slot="step"` buttons around `data-slot="title"`, and `<div role="grid" data-slot="sheet" data-view="days|months|years">`. A day is `<button role="gridcell" data-slot="day" value="2026-12-24">` in a `data-slot="cell"`, which carries `data-today` and `data-outside`. The shape of a range is a `data-slot="band"` in the first covered cell of a week.

## Keyboard

One day is in the tab order: the last one used, then the chosen one, then today. Left and right go by a day, up and down by a week, Home and End to the ends of the week, Page Up and Page Down by a month, with Shift by a year. The sheet turns with the focus. In the choice of a month or a year the arrows go by a cell and by a row. Enter and Space choose. Escape gives up a started range or leaves the choice of a month.

## Overflow

Never wider than its parent: the columns narrow together, and a long name of a day or of the week column ends with an ellipsis. A day never gets narrower than its two digits, nor than 24 px for a finger; with less room than that the sheet scrolls sideways.

## Example

```tsx
import { Calendar, CalendarRange, type CalendarLabels } from '@mattymroz/tessera/calendar'

const LABELS: CalendarLabels = { previous: 'Previous', next: 'Next', choose: 'choose a month' }

<Calendar locale="en-US" labels={LABELS} min={today} isDisabled={isWeekend} value={day} onValueChange={setDay} />
<CalendarRange locale="en-US" labels={LABELS} months={2} value={trip} onValueChange={setTrip} />
```

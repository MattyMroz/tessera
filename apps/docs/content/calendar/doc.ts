import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'calendar',
  title: 'Calendar',
  group: 'Inputs',
  summary: 'A month to choose a day or a range from. The chosen plate flies between the days, and a range is one shape per week.',
  use: ['A day whose weekday matters: a delivery, a visit, a release.', 'A range that is easier to see than to type.'],
  avoid: ['A date far away, such as a birthday. Use Date field, where it is typed.', 'A form where the date is one of many fields. Use Date field, which keeps the calendar in a popup.'],
  variants: [
    {
      id: 'A',
      demo: 'One',
      title: 'One month',
      good: ['252 px wide, so it fits a card, a popup and a phone.', 'The days of the neighbouring months are in sight and can be chosen.'],
      bad: ['A range over the end of a month needs a turn of the sheet in the middle.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Two',
      title: 'Two months',
      good: ['A range over the end of a month takes two clicks.', 'The whole trip is in sight.'],
      bad: ['Needs 520 px. When there is less room, the second month goes under the first one.'],
    },
    {
      id: 'C',
      demo: 'Weeks',
      title: 'Week numbers',
      good: ['Plans made by week stay readable: sprints, shifts, school.'],
      bad: ['One more column of numbers, which most people do not need.'],
    },
  ],
  examples: [
    { demo: 'Delivery', title: 'Days off', text: 'Weekends and days before today cannot be chosen, and the arrows stop at the last month with a free day.' },
    { demo: 'Trip', title: 'First and last day', text: 'A trip often goes over the end of a month, so there are two. After the first click the text asks for the last day, and Escape gives up.' },
    { demo: 'Languages', title: 'Any language', text: 'Names, digits, the first day of the week and the direction follow the locale. There are no texts to translate but three labels.' },
  ],
  parts: [
    {
      name: 'Calendar',
      text: 'One day. Days are texts such as 2026-12-24, so they never move by a time zone.',
      props: [
        { name: 'locale', type: 'string', required: true, text: 'Language of the names and digits, and the first day of the week.' },
        { name: 'labels', type: '{ previous: string; next: string; choose: string }', required: true, text: 'Words for a screen reader: for the two arrows and for the title that opens the choice of a month.' },
        { name: 'value, defaultValue', type: 'string | null', default: 'null', text: 'Controlled or starting day.' },
        { name: 'onValueChange', type: '(value: string) => void', text: 'Called with the chosen day.' },
        { name: 'min, max', type: 'string', text: 'The first and the last day that can be chosen.' },
        { name: 'isDisabled', type: '(day: string) => boolean', text: 'Days off between them.' },
        { name: 'months', type: '1 | 2', default: '1', text: 'Sheets side by side.' },
        { name: 'weekLabel', type: 'string', text: 'Shows the numbers of the weeks under this heading.' },
        { name: 'weekStart', type: '0 | 1 | 2 | 3 | 4 | 5 | 6', default: 'from locale', text: 'First day of the week, 0 for Sunday.' },
        { name: 'defaultMonth', type: 'string', text: 'The month shown at first, such as 2026-12. By default it is the month of the value or of today.' },
        { name: 'onMonthChange', type: '(month: string) => void', text: 'Called when the sheet turns to another month.' },
        { name: 'today', type: 'string', default: 'clock of the device', text: 'The day with the dot.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'A day is as tall as a button of the same size.' },
        { name: 'sliding', type: "'stretch' | 'glide' | 'bounce' | 'off'", default: 'inherited', text: 'How the plates travel.' },
      ],
    },
    {
      name: 'CalendarRange',
      text: 'Two days with everything between them. Takes the other props of Calendar.',
      props: [
        { name: 'value, defaultValue', type: 'readonly [from: string, to: string] | null', default: 'null', text: 'Controlled or starting range.' },
        { name: 'onValueChange', type: '(value: CalendarSpan) => void', text: 'Called once, when both days are chosen.' },
        { name: 'onStartChange', type: '(start: string | null) => void', text: 'Called with the first day, and with null when the range is finished or given up.' },
      ],
    },
  ],
  keys: [
    ['Left, Right', 'One day.'],
    ['Up, Down', 'One week.'],
    ['Home, End', 'First or last day of the week.'],
    ['Page up, Page down', 'One month. With Shift, one year.'],
    ['Enter, Space', 'Chooses the day.'],
    ['Escape', 'Gives up a started range, or goes back from the choice of a month.'],
  ],
  pillars: [
    'Size: a day is a button of the same size, and the space around it belongs to it too, so there is no dead spot between two days.',
    'Shape: the plate and the ends of a range have the corner of a button.',
    'Sliding: the plate of the chosen day and the one under the pointer fly on the same springs as in a toggle group.',
    'Color: the chosen day is black, the range is the gray of a selected row. Nothing has an outline.',
  ],
}

import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Calendar',
  group: 'Choices',
  summary: 'The days of a month on one sheet that never changes its height. A day or a span of days is chosen on it.',
  inRow: false,
  parts: {
    Calendar: {
      label: 'What the day is for, for screen readers.',
      locale: 'The language of the names, and the country that decides on which day a week begins.',
      range: 'Two clicks choose a span of days.',
      value: 'The day as YYYY-MM-DD, when the app decides, or null for none. A range takes a pair.',
      defaultValue: 'The day at the start.',
      onValueChange: 'Runs with the new day, or with both ends of a finished range in the order of time.',
      min: 'The first day that can be chosen.',
      max: 'The last day that can be chosen.',
      isDisabled: 'Says which days between the first and the last cannot be chosen.',
      today: 'The day with the dot, when the app knows it better than the device.',
      name: 'The name under which a form sends the day. A range sends two.',
      disabled: 'Takes the calendar out of use.',
    },
  },
  examples: [
    { demo: 'Days', title: 'A range', text: 'The first click starts a span, and the days up to the pointer show what the second one will take. Escape forgets the start.' },
    { demo: 'Limits', title: 'Days that are off', text: 'The arrows stop at the last month with a day to choose. A day that is off can be reached and heard, and not chosen.' },
    { demo: 'Languages', title: 'Languages', text: 'The names and the first day of the week come from the locale.' },
    { demo: 'InForm', title: 'In a form', text: 'A form sends the day, and brings the first one back on reset.' },
    { demo: 'Extremes', title: 'Edges', text: 'Nothing chosen, out of use, a range of one day and one longer than the sheet.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Comes to the arrows, to the title and then once to the sheet, on the chosen day or on today.' },
    { keys: 'Arrows', does: 'Go by a day and by a week, also into another month.' },
    { keys: 'Home and End', does: 'Go to the first and the last day of the week.' },
    { keys: 'Page Up and Page Down', does: 'Go by a month, and with Shift by a year.' },
    { keys: 'Enter or Space', does: 'Chooses the day.' },
    { keys: 'Escape', does: 'Forgets the start of a range, and goes back from the list of months or years.' },
  ],
  sources: [
    { title: 'Trip Dates by jeetnirnejak', url: 'https://x.com/insporadesign/status/2091528207962947664', took: 'A range is one capsule in every week with full ends, and today has a dot.' },
    { title: 'UI Arc calendar', url: 'https://uiarc.dev/components/calendar', took: 'The chosen disc rides from day to day, and quiet days of the months around fill the sheet.' },
    { title: 'uibrik range calendar', url: 'https://uibrik.com/components/range-calendar', took: 'The title in the middle and the arrows over the first and the last column.' },
    { title: 'WAI-ARIA date picker', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/', took: 'All the keys, and one stop of Tab on the sheet.' },
  ],
}

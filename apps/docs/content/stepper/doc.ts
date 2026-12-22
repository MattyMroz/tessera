import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'stepper',
  title: 'Stepper',
  group: 'Navigation',
  summary: 'The steps of a process and the one you are on. The dark mark stretches over the line to the next step and the line fills behind it.',
  use: ['A form split into a few screens: an order, a sign-up, an import.', 'A process that runs by itself and can fail on one step.', 'What happened and when: the same column is a timeline.'],
  avoid: ['Views in any order. Use Tabs.', 'How far one task is. Use Progress.', 'Two steps. A title and a button say it.'],
  variants: [
    {
      id: 'A',
      demo: 'Marks',
      title: 'Marks',
      good: ['The state is a shape: a check, a number, an exclamation mark.', 'One dark mark on the screen, so the open step is found at once.'],
      bad: ['The names need width: about 70 px a step.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Bars',
      title: 'Bars',
      good: ['Quieter and lower, right under a title.', 'All the width belongs to the names.'],
      bad: ['No numbers and no checks, so done and open differ only by shade.'],
    },
    {
      id: 'C',
      demo: 'Vertical',
      title: 'Column',
      good: ['Room for a sentence under every name.', 'Fits a phone and a side panel as it is.'],
      bad: ['Takes height: 60 px a step.'],
    },
  ],
  examples: [
    { demo: 'Failed', title: 'A step that failed', text: 'The mark turns red and the description says what to do. Nothing after it has started.' },
    { demo: 'Tour', title: 'Over slides', text: 'The page holds the index. The bars open a slide, and dragging a slide moves the bars.' },
    { demo: 'History', title: 'Timeline', text: 'Events with dates in the same column. An icon, an avatar or a dot, and a tone where the result matters.' },
  ],
  parts: [
    {
      name: 'Stepper',
      text: 'The process. In a container narrower than 400 px it says “2 of 4” and the name of the open step.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Name of the process.' },
        { name: 'steps', type: '{ label, description?, icon?, failed? }[]', required: true, text: 'The steps in order. An icon takes the place of the number.' },
        { name: 'value', type: 'number', required: true, text: 'Index of the open step, or the number of steps when all are done.' },
        { name: 'reached', type: 'number', default: 'value', text: 'Index of the furthest step reached. Later steps stay done when an earlier one is opened.' },
        { name: 'onValueChange', type: '(value: number) => void', text: 'Makes the reached steps buttons.' },
        { name: 'stateLabels', type: '{ done, current, error, upcoming }', required: true, text: 'The states in words, for a screen reader.' },
        { name: 'countLabel', type: '(at: number, count: number) => string', required: true, text: 'The place in words, shown when the row is narrow.' },
        { name: 'variant', type: "'marks' | 'bars'", default: "'marks'", text: 'Marks joined by lines, or one bar per step.' },
        { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", text: 'A row or a column. Bars are always a row.' },
        { name: 'size, sliding', type: "'xs' … 'xl', 'stretch' … 'off'", default: 'inherited', text: 'Height of a mark, and how the dark one travels.' },
      ],
    },
    {
      name: 'Timeline',
      text: 'A column of events, the newest first or last, as you order them.',
      props: [
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Size of the marks and the text.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'Timeline items.' },
      ],
    },
    {
      name: 'TimelineItem',
      text: 'One event.',
      props: [
        { name: 'title', type: 'ReactNode', required: true, text: 'What happened.' },
        { name: 'description', type: 'ReactNode', text: 'Gray text under it.' },
        { name: 'time, dateTime', type: 'ReactNode, string', text: 'When, as people read it and as a machine does.' },
        { name: 'icon, media', type: 'ReactNode', text: 'An icon on a soft plate, or an Avatar. Without both a dot marks the event.' },
        { name: 'tone', type: "'neutral' | 'accent' | 'danger' | 'success' | 'warning' | 'info'", text: 'Color of the icon or the dot.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Goes through the reached steps. Without onValueChange nothing is focused.'],
    ['Enter, Space', 'Opens the step.'],
  ],
  pillars: [
    'Size: a mark is as tall as a button, so both stand in one line.',
    'Sliding: the open step is the solid pill; its front edge leaves first and the rest catches up.',
    'Motion: a line fills by scale; the number lights up when the pill lands.',
    'Shape: marks take the corner setting: circles, rounded squares or squares.',
    'Color: only the open step is dark; red appears only with a failure.',
  ],
}

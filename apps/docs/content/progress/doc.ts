import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'progress',
  title: 'Progress',
  group: 'Feedback',
  summary: 'How much of a task is done, on a thin track. The end of the fill stands exactly at the value.',
  use: ['A task with a known end: an upload, an export, a download.', 'An amount used out of a limit, such as storage.', 'A few steps of the same weight: 3 of 5.'],
  avoid: ['The user sets the value. Use Slider.', 'There is no room for a bar. Use Progress ring.', 'The wait is short and has no measure. Use Spinner.'],
  variants: [
    {
      id: 'A',
      demo: 'Above',
      title: 'Text above',
      good: ['The name and the number read first, the bar confirms them.', 'The bar takes the whole width, so small steps are visible.'],
      bad: ['Takes two lines of height.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Beside',
      title: 'Text beside',
      good: ['One line each, and the bars of a stack start and end together, so they compare at a glance.'],
      bad: ['A long name leaves a short bar.'],
    },
    {
      id: 'C',
      demo: 'Bare',
      title: 'Track alone',
      good: ['The quietest one, for the edge of a card or a list row.'],
      bad: ['Shows no number, so the name has to stand nearby.'],
    },
    {
      id: 'D',
      demo: 'Segments',
      title: 'Segments',
      good: ['Steps can be counted without reading.'],
      bad: ['Works up to about 10 steps.', 'Steps of different length look equal.'],
    },
  ],
  examples: [
    { demo: 'Steps', title: 'Steps', text: 'The fill of a segment grows by scale, so a step costs no layout.' },
    { demo: 'Unknown', title: 'Unknown length', text: 'With value null a piece travels along the track. Give a number as soon as you have one.' },
    { demo: 'Tones', title: 'Result', text: 'A tone tells how it ended. The text says the same for people who do not see the color.' },
  ],
  parts: [
    {
      name: 'Progress',
      text: 'A progress bar for a screen reader, with an optional name and value.',
      props: [
        { name: 'value', type: 'number | null', required: true, text: 'How much is done, from 0 to max. null means the length is unknown.' },
        { name: 'max', type: 'number', required: true, text: 'The value of a finished task.' },
        { name: 'label', type: 'ReactNode', text: 'Visible name. Without it the track stands alone, and aria-label or aria-labelledby is required.' },
        { name: 'layout', type: "'above' | 'beside'", default: "'above'", text: 'Where the name and the value stand.' },
        { name: 'format', type: '(value: number) => string', default: 'String', text: 'The value as people read it, on screen and in a screen reader.' },
        { name: 'segments', type: 'number', default: '1', text: 'Splits the track into equal pieces.' },
        { name: 'tone', type: "'neutral' | 'accent' | 'danger' | 'success' | 'warning' | 'info'", text: 'Color of the fill. Without it the fill has the color of a solid button.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Thickness of the track and size of the text: 2, 3, 3, 4 and 5 px.' },
      ],
    },
  ],
  keys: [],
  pillars: [
    'Size: the track has the thickness of --ts-size-rail, a seventh of a button of the same size.',
    'Motion: the bar scales and its round end travels, both in 260 ms on the compositor; an unknown length uses the shared sweep.',
    'State: the track is the ink of a switch that is off, so it reads on a page, a card and a popup.',
    'Shape: the ends follow the corner setting, from square to round.',
  ],
}

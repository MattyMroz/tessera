import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'alert',
  title: 'Alert',
  group: 'Feedback',
  summary: 'A message on a surface filled with its tone, without an outline and without a stripe at the side.',
  use: ['Something went wrong and the page has to say what to do next.', 'A lasting hint about the content around it.'],
  avoid: ['The message can disappear by itself. Use Toast.', 'It needs an answer before anything else. Use Alert dialog.'],
  variants: [
    {
      id: 'A',
      demo: 'Titled',
      title: 'Title and text',
      good: ['The title says what happened, the text says what to do.'],
      bad: ['Too tall for a short hint.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'OneLine',
      title: 'One line',
      good: ['Low enough to stand between the fields of a form.'],
      bad: ['A longer text has nothing that leads the eye.'],
    },
    {
      id: 'C',
      demo: 'Bare',
      title: 'Without an icon',
      good: ['The calmest one, and the text gets the whole width.'],
      bad: ['Only the fill tells the tone.'],
    },
    {
      id: 'D',
      demo: 'Neutral',
      title: 'Without a tone',
      good: ['Black and white, for a page where colors mean something else.'],
      bad: ['An error looks like a hint.'],
    },
  ],
  examples: [
    { demo: 'AfterAction', title: 'After an action', text: 'Press Connect. The default role is alert, so a screen reader reads the message as soon as it appears.' },
    { demo: 'Tones', title: 'Tones', text: 'The tone fills the surface by 8 % and colors the icon. The text stays black or white.' },
  ],
  parts: [
    {
      name: 'Alert',
      text: 'A div with a role. It takes every native div prop except className and style.',
      props: [
        { name: 'tone', type: "'neutral' | 'accent' | 'danger' | 'success' | 'warning' | 'info'", default: "'neutral'", text: 'What the message means. It colors the fill and the icon.' },
        { name: 'icon', type: 'ReactNode', text: 'An icon in line with the first line of text.' },
        { name: 'title', type: 'ReactNode', text: 'What happened, in a few words.' },
        { name: 'children', type: 'ReactNode', text: 'The message. Under a title it is smaller and gray.' },
        { name: 'role', type: "'alert' | 'status' | 'note'", default: "'alert'", text: 'alert interrupts the reader, status waits for a pause, note is read only in its place.' },
      ],
    },
  ],
  keys: [],
  pillars: [
    'Shape: the padding is equal on all four sides, measured from the letters and from the icon.',
    'Space: one step tighter than a card.',
    'Color: the tone mixes into the surface, so it stays a tint in light and in dark mode.',
    'Motion: none. A message that slides in would move the page under the reader.',
  ],
}

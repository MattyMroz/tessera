import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Affix',
  group: 'Layout',
  summary: 'Holds one thing at an edge or in a corner of the window while the page scrolls under it.',
  inRow: false,
  parts: {
    Affix: {
      side: 'The edge of the window: bottom, unless you say top.',
      align: 'Where on that edge: at its end, unless you say start or center.',
      open: 'Whether the thing is there. It fades in and out in its place, and nothing can reach it while it is away.',
      children: 'One thing that floats: a raised button, a track, a card.',
    },
    BackToTop: {
      label: 'The name of the button for screen readers.',
      side: 'The edge of the window: bottom, unless you say top.',
      align: 'Where on that edge: at its end, unless you say start or center.',
    },
  },
  examples: [
    { demo: 'ToTheTop', title: 'Back to the top', text: 'The button comes after one screen of scrolling and takes the focus to the top with it.' },
    { demo: 'OverBar', title: 'Over a bar', text: 'What is stuck to the same edge pushes it up.' },
    { demo: 'Led', title: 'Led by the app', text: 'The app says when the thing is there.' },
    { demo: 'Extremes', title: 'Edges', text: 'Both top corners and words that are too long.' },
  ],
  keyboard: [{ keys: 'Tab', does: 'Comes to it in the place where it stands in the page, not in the window.' }],
  sources: [
    { title: 'Mantine Affix', url: 'https://mantine.dev/core/affix/', took: 'Any thing can stand there, and the button to the top comes after a scroll.' },
    { title: 'Ant Design FloatButton', url: 'https://ant.design/components/float-button', took: 'A button to the top is a ready part.' },
  ],
}

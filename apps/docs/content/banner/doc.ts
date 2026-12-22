import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'banner',
  title: 'Banner',
  group: 'Feedback',
  summary: 'One line of news for the whole page, with one thing to do and a way to close it.',
  use: ['Something new, or a planned break, at the top of a page.'],
  avoid: ['A mistake or a warning next to its cause. Use Alert.', 'The result of an action. Use Toast.', 'Two pieces of news at once. Choose the more important one.'],
  variants: [
    { id: 'A', demo: 'Island', title: 'An island', good: ['Speaks the language of the other panels.'], bad: ['Less a part of the whole page.'], pick: true },
    { id: 'B', demo: 'Edge', title: 'From edge to edge', good: ['Belongs to the whole window at first sight.'], bad: ['A hard gray bar over rounded parts.'] },
  ],
  examples: [],
  parts: [
    {
      name: 'Banner',
      text: 'The line. A region with its own name for a screen reader.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Names the region.' },
        { name: 'variant', type: "'island' | 'edge'", default: "'island'", text: 'A rounded panel, or a bar without corners.' },
        { name: 'icon', type: 'ReactNode', text: 'A sign before the text.' },
        { name: 'action', type: 'ReactNode', text: 'One Button.' },
        { name: 'onDismiss, dismissLabel', type: '() => void, string', text: 'A cross and its name. The page remembers that it was closed.' },
      ],
    },
  ],
  keys: [['Tab', 'Goes to the button and to the cross.']],
  pillars: ['Depth: a sunken panel, so it stays behind the content of the page.', 'Space: on a narrow page the buttons go under the text.'],
}

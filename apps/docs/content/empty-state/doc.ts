import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'empty-state',
  title: 'Empty state',
  group: 'Feedback',
  summary: 'What stands in a place that has nothing to show yet: what is missing, why, and the next step.',
  use: ['A list, a table or a page before its first item.', 'A search or a filter with no results.', 'Everything is done and nothing is left.'],
  avoid: ['The content is still loading. Use Skeleton.', 'Something failed and needs attention. Use Alert.'],
  variants: [
    {
      id: 'A',
      demo: 'Tile',
      title: 'Icon on a tile',
      good: ['The tile gives the empty place a center.', 'The icon keeps the size and stroke of the ones in buttons.'],
      bad: ['Looks a little like a button that does nothing.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Plain',
      title: 'Plain icon',
      good: ['Quieter: a thin, larger icon without a background.'],
      bad: ['The thin line is weaker than the other icons on the page.'],
    },
    {
      id: 'C',
      demo: 'TextOnly',
      title: 'Text only',
      good: ['The lowest one, for a small panel.', 'Nothing to pick when no icon fits the subject.'],
      bad: ['On a whole page it looks unfinished.'],
    },
  ],
  examples: [
    { demo: 'NoResults', title: 'No results', text: 'The title repeats what was searched, and the button undoes it.' },
    { demo: 'AllDone', title: 'All done', text: 'Good news needs no action.' },
  ],
  parts: [
    {
      name: 'EmptyState',
      text: 'Everything is centered and takes the width of its place.',
      props: [
        { name: 'title', type: 'ReactNode', required: true, text: 'What is missing, in a few words.' },
        { name: 'level', type: '1 | 2 | 3 | 4', required: true, text: 'Level of the heading, one below the heading above it.' },
        { name: 'description', type: 'ReactNode', text: 'Why it is empty and what to do. One or two sentences.' },
        { name: 'icon', type: 'ReactNode', text: 'An icon of the subject. Hidden from a screen reader.' },
        { name: 'actions', type: 'ReactNode', text: 'One or two buttons. The first one is the next step.' },
        { name: 'variant', type: "'tile' | 'plain'", default: "'tile'", text: 'The icon on a soft tile, or a thin one alone.' },
      ],
    },
  ],
  keys: [],
  pillars: [
    'Type: lines end at 36 characters, so a short text stays a calm column on a wide page.',
    'Space: the gaps follow the density setting, like the inside of a card.',
    'State: the tile has the fill of a soft button, so it shows on a page and on a card.',
  ],
}

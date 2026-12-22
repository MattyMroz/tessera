import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'bento',
  title: 'Bento',
  group: 'Layout',
  summary: 'Cards of different widths in one grid. It counts its own columns from the room it has, and the cards travel to their new places.',
  use: ['The front page of an app: a few numbers, a few switches, one big thing.', 'A page that has to work on a phone and on a wide screen with the same cards.'],
  avoid: ['Things of one kind that people compare. Use Table or Item.', 'Panels that people size and move themselves. Use Splitter or Leaves.', 'A step that has to be read after another. A big card can leave a gap that a later card fills.'],
  variants: [
    {
      id: 'A',
      demo: 'Travel',
      title: 'Cards travel',
      good: ['The eye keeps the card it was reading when the grid changes.', 'Only the place moves. The text is never squeezed.'],
      bad: ['Cards pass over each other for a third of a second.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'AtOnce',
      title: 'Cards change places at once',
      good: ['Nothing moves, so nothing has to be waited for.'],
      bad: ['After the change every card has to be found again.'],
    },
  ],
  examples: [
    { demo: 'DragTheEdge', title: 'Drag the edge', text: 'Pull the edge on the right. Four columns become three, two and one, by the room they have and not by the width of the window.' },
    { demo: 'Doors', title: 'Cards that open something', text: 'A card with an address is one link and gives way when pressed. Every third one is wide.' },
    { demo: 'Tall', title: 'A tall card', text: 'tall takes two rows, wide takes two columns, and both together make the biggest one.' },
  ],
  parts: [
    {
      name: 'Bento',
      text: 'The grid. Takes the props of a native div.',
      props: [
        { name: 'columns', type: '2 | 3 | 4', default: '4', text: 'The most columns. A narrow grid has fewer.' },
        { name: 'sliding', type: "'stretch' | 'glide' | 'bounce' | 'off'", default: 'inherited', text: 'How the cards travel when the number of columns changes. With off they change places at once.' },
      ],
    },
    {
      name: 'BentoItem',
      text: 'One place. What is in it fills it, so put one Card inside.',
      props: [
        { name: 'wide', type: 'boolean', default: 'false', text: 'Two columns, as soon as the grid has two.' },
        { name: 'tall', type: 'boolean', default: 'false', text: 'Two rows.' },
      ],
    },
  ],
  keys: [['Tab', 'Goes through the cards in the order of the code, which stays the same in every width.']],
  pillars: [
    'Size: the smallest card is 148 px in both directions. A row grows with its content.',
    'Space: the gap between cards comes from density, like the gap between other parts of one group.',
    'Sliding: the same spring as in a list, 320 ms. A card caught on the way goes on from where it is.',
    'Twelve places fill every layout without a hole: a wide or a tall card counts as two, a big one as four.',
  ],
}

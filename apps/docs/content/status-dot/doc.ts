import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'status-dot',
  title: 'Status dot',
  group: 'Display',
  summary: 'A small sign and a word that say how something is. The shape carries the meaning, the color only adds to it.',
  use: ['The state of a service, a device or a person, next to its name.', 'Something that is going on right now: recording, updating.'],
  avoid: ['How far something is. Use Progress.', 'A person with a picture. Use the status of Avatar.', 'A word that needs a background. Use Badge with a dot.'],
  variants: [
    {
      id: 'A',
      demo: 'Shapes',
      title: 'By shape',
      good: ['Four shapes that are told apart without any color.', 'Black and white, so a long list stays calm.'],
      bad: ['A new user has to learn them once, so the word stays.'],
      pick: true,
    },
    { id: 'B', demo: 'Colors', title: 'With color', good: ['Trouble is seen from far away.'], bad: ['On a list of twenty the colors shout over the names.'] },
  ],
  examples: [{ demo: 'Recording', title: 'Going on right now', text: 'The ring around the dot breathes. With announce a screen reader says the change.' }],
  parts: [
    {
      name: 'StatusDot',
      text: 'A sign and a word.',
      props: [
        { name: 'children', type: 'ReactNode', text: 'The word. Without it aria-label is required.' },
        { name: 'variant', type: "'full' | 'ring' | 'minus' | 'live'", default: "'full'", text: 'On, off, not quite, and going on right now.' },
        { name: 'tone', type: "'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info'", default: "'neutral'", text: 'Color of the sign. The word stays black.' },
        { name: 'announce', type: 'boolean', default: 'false', text: 'A screen reader says the word when it changes.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Size of the word and the sign.' },
      ],
    },
  ],
  keys: [],
  pillars: [
    'Size: the sign is twice the thickness of a rail, 8 px at the default size.',
    'Type: the sign stands in the middle of the capital letters.',
    'Motion: only live moves, and only opacity. Without motion the ring stands still.',
  ],
}

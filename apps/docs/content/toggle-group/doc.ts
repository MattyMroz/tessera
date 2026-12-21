import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'toggle-group',
  title: 'Toggle group',
  group: 'Actions',
  summary: 'One choice out of a few, all in one row. The front edge of the pill leaves first and the back edge catches up with it.',
  use: ['Two to five short options: a view, a range, an alignment.', 'The choice works at once, without a Save button.'],
  avoid: ['Many options or long names. Use Select.', 'Several options can be on together. Use Toggle.', 'Each option opens its own content. Use Tabs.'],
  variants: [
    {
      id: 'A',
      demo: 'Stretch',
      title: 'Stretch',
      good: ['The pill stretches toward the new option, so the eye follows it.', 'The front edge reaches the clicked option in 200 ms.'],
      bad: ['The back edge needs 420 ms to catch up.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Glide',
      title: 'Glide',
      good: ['Both edges travel together, so the pill keeps its size.', 'All of it is over in 260 ms.'],
      bad: ['On a long way the pill leaves the old option before it touches the new one.'],
    },
    {
      id: 'C',
      demo: 'Bounce',
      title: 'Bounce',
      good: ['Playful: the pill runs past the option and comes back.', 'At the end of the track it squeezes against the wall.'],
      bad: ['Tiring in a tool used all day.'],
    },
    {
      id: 'D',
      demo: 'Off',
      title: 'No sliding',
      good: ['The pill is in its new place in one frame.', 'Reduced motion in the system turns every mode into this one.'],
      bad: ['Nothing shows which option was chosen before.'],
    },
  ],
  examples: [
    { demo: 'Pills', title: 'Raised or flat pill', text: 'The raised pill stands out from the track. The flat one is a tint and takes the accent color of the theme.' },
    { demo: 'Filter', title: 'Controlled', text: 'The page holds the choice and shows the tasks that match it.' },
    { demo: 'Settings', title: 'In a settings card', text: 'Inside a Field the group stands at the end of the row, on the line of its label.' },
  ],
  parts: [
    {
      name: 'ToggleGroup',
      text: 'The track, the pill and the choice.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Name of the group for a screen reader.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'The ToggleGroupItem elements.' },
        { name: 'value, defaultValue', type: 'string', text: 'Controlled or starting choice. Without both, nothing is chosen.' },
        { name: 'onValueChange', type: '(value: string) => void', text: 'The new choice.' },
        { name: 'variant', type: "'raised' | 'active'", default: "'raised'", text: 'A raised pill or a flat tint.' },
        { name: 'sliding', type: "'stretch' | 'glide' | 'bounce' | 'off'", default: 'inherited', text: 'How the pill travels to the new option.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height, text and icons of the options.' },
      ],
    },
    {
      name: 'ToggleGroupItem',
      text: 'One option. All options are as wide as the widest one.',
      props: [
        { name: 'value', type: 'string', required: true, text: 'What the group reports for this option.' },
        { name: 'children', type: 'ReactNode', text: 'The label.' },
        { name: 'icon', type: 'ReactNode', text: 'Stands before the label, or alone.' },
        { name: 'aria-label', type: 'string', text: 'Name of the option. Required when it is only an icon.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the option; clicks and keys skip it.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Enters the group at the chosen option, the next Tab leaves it.'],
    ['Arrow right, Arrow down', 'Chooses the next option, after the last one the first.'],
    ['Arrow left, Arrow up', 'Chooses the previous option, before the first one the last.'],
    ['Home, End', 'Chooses the first or the last option.'],
    ['A letter', 'Chooses the next option that starts with it.'],
    ['Enter, Space', 'Chooses the focused option when nothing is chosen yet.'],
  ],
  pillars: [
    'Size: an option has the height of a button of the same size, and the gap around it grows with that height.',
    'Shape: the track is concentric with the pill at every corner setting.',
    'Sliding: a second, weaker pill follows the pointer and passes under the chosen one.',
    'Depth: a raised pill in a sunken track, the same pair as in a slider.',
  ],
}

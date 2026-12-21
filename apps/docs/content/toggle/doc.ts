import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'toggle',
  title: 'Toggle',
  group: 'Actions',
  summary: 'A button that stays on until it is pressed again. While it is off its icon and text are gray, so on and off differ even under the pointer.',
  use: ['One option of a view that is on or off: bold, a grid, a filter.', 'A mark on a thing: starred, pinned.'],
  avoid: ['A setting in a form or on a settings page. Use Switch.', 'One choice out of a few. Use Toggle group.', 'An action that is over at once. Use Button.'],
  variants: [
    {
      id: 'A',
      demo: 'Soft',
      title: 'Soft',
      good: ['Calm, so a few of them can be on side by side.', 'The same gray as an open menu button or a chosen row.'],
      bad: ['Weak when it stands alone on a busy background.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Solid',
      title: 'Solid',
      good: ['On is seen from across the room, like a switch.'],
      bad: ['Two or three on at once look like a row of main buttons.'],
    },
    {
      id: 'C',
      demo: 'Outline',
      title: 'Outline',
      good: ['Looks pressable while it is off, good for filters.'],
      bad: ['The edges add up when there are many.'],
    },
    {
      id: 'D',
      demo: 'Glyph',
      title: 'Filled icon',
      good: ['The quietest one: only the icon fills, nothing appears around it.'],
      bad: ['Works only with closed shapes, such as a star or a pin.', 'Too small a sign for an option that changes the whole screen.'],
    },
  ],
  examples: [
    { demo: 'Filters', title: 'Filters', text: 'The page holds the chosen filters and hears every change.' },
    { demo: 'Starred', title: 'A star in every row', text: 'The name of the row belongs in aria-label, so each star is told apart.' },
  ],
  parts: [
    {
      name: 'Toggle',
      text: 'A native button with aria-pressed. Takes the props of a button.',
      props: [
        { name: 'pressed, defaultPressed', type: 'boolean', default: 'false', text: 'Controlled or starting state.' },
        { name: 'onPressedChange', type: '(pressed: boolean) => void', text: 'Every change of the state.' },
        { name: 'variant', type: "'soft' | 'solid' | 'outline' | 'glyph'", default: "'soft'", text: 'How it looks when it is on.' },
        { name: 'icon', type: 'ReactNode', text: 'An icon before the text. An icon alone needs aria-label.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height, text and icon together.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the button and takes it out of the tab order.' },
      ],
    },
  ],
  keys: [['Enter, Space', 'Turns it on or off.']],
  pillars: [
    'State: the fill of a toggle that is on is the fill of every chosen thing in Tessera.',
    'Size: an icon alone makes a circle as wide as it is high.',
    'Motion: the whole button gives way by three percent under the finger; the color changes in one frame.',
  ],
}

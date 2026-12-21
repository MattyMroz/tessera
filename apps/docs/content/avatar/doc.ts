import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'avatar',
  title: 'Avatar',
  group: 'Display',
  summary: 'A person or a team in the size of a button: a photo, initials or an icon, with an optional status dot.',
  use: ['A person in a list, a comment or a menu.', 'A few people at once: a group with a count at the end.'],
  avoid: ['A picture that matters by itself. Use an image.', 'An action by itself. Put the avatar into a Button or a Menu item as its icon.'],
  variants: [
    {
      id: 'A',
      demo: 'Circle',
      title: 'Circle',
      good: ['Reads as a person at once.', 'Matches the round buttons beside it.'],
      bad: ['Cuts the corners of a logo.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Square',
      title: 'Rounded square',
      good: ['Leaves room for a logo.', 'Tells a team, an app or an assistant from a person.'],
      bad: ['Beside round buttons it looks like another system.'],
    },
  ],
  examples: [
    { demo: 'InMenu', title: 'In a menu', text: 'An avatar of size xs takes the place of an icon in a button and in a menu row.' },
    { demo: 'Group', title: 'Group with a count', text: 'The gap between the faces has the color of the surface under them, so it works on a page and on a card.' },
    { demo: 'Sizes', title: 'Sizes', text: 'The same heights as buttons. One letter fits every size, two letters need md or more.' },
  ],
  parts: [
    {
      name: 'Avatar',
      text: 'One face. The photo covers the initials when it has loaded; if it fails, the initials stay.',
      props: [
        { name: 'alt', type: 'string', required: true, text: 'Name for a screen reader. An empty string when the name stands beside the avatar.' },
        { name: 'src', type: 'string', text: 'Address of the photo.' },
        { name: 'children', type: 'ReactNode', text: 'One or two letters, or a count such as +3.' },
        { name: 'icon', type: 'ReactNode', text: 'An icon in place of the letters.' },
        { name: 'shape', type: "'circle' | 'square'", default: "'circle'", text: 'Outline of the face.' },
        { name: 'status', type: '{ tone: Tone, label: string }', text: 'A dot in the corner. The label is read after the name.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Diameter: 16, 20, 24, 28 and 36 px.' },
      ],
    },
    {
      name: 'AvatarGroup',
      text: 'A row of overlapping avatars. Letters stand in the middle of the part you can see, so the next face does not cut them.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'Who these people are.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Size of every avatar in the group.' },
      ],
    },
  ],
  keys: [],
  pillars: [
    'Size: the height of a button of the same size, letters one step smaller.',
    'Shape: the square has the corner of a checkbox and follows the corner setting.',
    'State: the empty face is as strong as a soft button on the surface under it, so it shows on a page, a card and a popup.',
    'Space: the hole around the status dot is cut out of the face, so any background shows through.',
  ],
}

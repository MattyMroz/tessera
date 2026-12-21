import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'button-group',
  title: 'Button group',
  group: 'Actions',
  summary: 'Buttons that belong together, on one sunken track or joined into one shape without lines between them.',
  use: ['A few actions on the same thing: undo and redo, zoom in and out.', 'One action with a menu of its other forms.'],
  avoid: ['One of the options stays chosen. Use Toggle group.', 'A long row of tools in several groups. Use Toolbar.'],
  variants: [
    {
      id: 'A',
      demo: 'Track',
      title: 'Track',
      good: ['Every button keeps its own shape under the pointer.', 'The same track as in a toggle group.'],
      bad: ['A third taller than a single button.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Soft',
      title: 'Joined, soft',
      good: ['As tall as one button, so it fits a row with others.'],
      bad: ['Where one button ends shows only under the pointer.'],
    },
    {
      id: 'C',
      demo: 'Raised',
      title: 'Joined, raised',
      good: ['Stands out from a gray background without an outline.'],
      bad: ['Three actions look like one key.'],
    },
    {
      id: 'D',
      demo: 'Outline',
      title: 'Joined, outline',
      good: ['One clear edge on any background.'],
      bad: ['Looks like a field with text inside.'],
    },
  ],
  examples: [
    { demo: 'Split', title: 'Split button', text: 'The main action and an arrow with its other forms. The menu is anchored to the whole group.' },
    { demo: 'Zoom', title: 'Zoom', text: 'The value has a fixed width, so the plus stays under the pointer. With aria-disabled the last button keeps its focus.' },
    { demo: 'Filter', title: 'A filter with a clear button', text: 'The second segment is there only when there is something to clear. After a click focus goes back to the first one.' },
  ],
  parts: [
    {
      name: 'ButtonGroup',
      text: 'A group with a name. Its children are Button and MenuTrigger.',
      props: [
        { name: 'variant', type: "'track' | 'joined'", required: true, text: 'Separate buttons on a track, or segments of one shape.' },
        { name: 'aria-label', type: 'string', required: true, text: 'Name of the group for a screen reader.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Size of every button. Set it here, so the corners of the group fit.' },
        { name: 'ref', type: 'Ref<HTMLDivElement>', text: 'The group element, for example as the anchor of a menu.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'The buttons. They stay in one row and shorten their labels when there is no room.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Moves to the next button. Every button is a stop of its own.'],
    ['Enter, Space', 'Runs the focused button.'],
  ],
  pillars: [
    'Size: the gap between the track and its buttons grows with their height, about an eighth of it.',
    'Shape: the track is concentric with its buttons, and joined segments share the corners of one button.',
    'State: hover appears in one frame and fades out in 150 ms.',
    'Motion: a button on a track gives way when pressed. A joined segment stands still, so the shape does not break.',
  ],
}

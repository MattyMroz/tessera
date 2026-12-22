import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'button-group',
  title: 'Button group',
  group: 'Actions',
  summary: 'Buttons and fields that belong together, laid like tiles: round on the outside, almost square where they meet.',
  use: ['A few actions on the same thing: undo and redo, zoom in and out.', 'One action with a menu of its other forms.', 'A field with the button that uses it.'],
  avoid: ['One of the options stays chosen. Use Toggle group.', 'A long row of tools in several groups. Use Toolbar.'],
  variants: [
    {
      id: 'A',
      demo: 'Tiles',
      title: 'Tiles',
      good: ['Every button is seen on its own, and all of them still read as one thing.', 'As tall as one button, so it fits a row with others.', 'Each tile gives way when pressed.'],
      bad: ['The joint of 2 px has to stay clean, so all tiles need the same height.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Track',
      title: 'Track',
      good: ['One highlight slides from button to button.', 'The same track as in a toggle group.'],
      bad: ['Looks like a toggle group with nothing chosen.', 'A third taller than a single button.'],
    },
    {
      id: 'C',
      demo: 'Soft',
      title: 'Joined, soft',
      good: ['One calm shape without lines.'],
      bad: ['Where one button ends shows only under the pointer.'],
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
    { demo: 'WithField', title: 'A field with its button', text: 'The field takes the room that is left. Any control can be a tile.' },
    { demo: 'Upright', title: 'One above another', text: 'Down the side of a map or a drawing, as tiles or on a track.' },
    { demo: 'Zoom', title: 'Zoom', text: 'The value has a fixed width, so the plus stays under the pointer. With aria-disabled the last button keeps its focus.' },
    { demo: 'Filter', title: 'A filter with a clear button', text: 'The second segment is there only when there is something to clear. After a click focus goes back to the first one.' },
  ],
  parts: [
    {
      name: 'ButtonGroup',
      text: 'A group with a name. Its children are Button, MenuTrigger, SelectTrigger and Input.',
      props: [
        { name: 'variant', type: "'tiles' | 'track' | 'joined'", default: "'tiles'", text: 'Tiles with a joint of 2 px, separate buttons on a track, or segments of one shape.' },
        { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", text: 'A row or a column. Joined goes only across.' },
        { name: 'sliding', type: "'stretch' | 'glide' | 'bounce' | 'off'", default: 'inherited', text: 'How the highlight of a track travels.' },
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
    'Shape: the pillar knows which corners of a tile are free and which meet a neighbor. A free corner is the corner of a button, a meeting one is a seventh of the height.',
    'Space: the joint is 2 px at every density. The gap between a track and its buttons is an eighth of their height.',
    'State: hover appears in one frame and fades out in 150 ms.',
    'Motion: a tile and a button on a track give way when pressed. A joined segment stands still, so the shape does not break.',
  ],
}

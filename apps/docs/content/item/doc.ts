import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'item',
  title: 'Item',
  group: 'Display',
  summary: 'A row for one thing: a picture, a title, a description and what can be done with it. In a list one highlight slides from row to row.',
  use: ['A person, a file, a chapter or a setting, one per row.', 'Rows that open something and still have a button or a menu of their own.'],
  avoid: ['The pages of an app in a side column. Use Nav.', 'Several values per row that people compare. Use Table.', 'Actions in a popup. Use Menu.'],
  variants: [
    {
      id: 'A',
      demo: 'Plain',
      title: 'Plain',
      good: ['Nothing but the content, so a long list stays calm.', 'One highlight slides under the pointer, as in a menu.'],
      bad: ['A row that opens looks like a row that does not, until the pointer comes.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Tiles',
      title: 'Tiles',
      good: ['Every row is seen as one thing before it is touched.', 'Right for a few settings with a control at the end.', 'Each tile gives way when pressed.'],
      bad: ['Ten tiles are a gray wall.', 'Inside a card they are a surface in a surface.'],
    },
  ],
  examples: [
    {
      demo: 'Settings',
      title: 'Settings',
      text: 'The row does not open, so nothing happens under the pointer: only the switch reacts. From the third line of text on, everything stands at the top.',
    },
    { demo: 'Chosen', title: 'One of them is open', text: 'current marks the open row. The strong highlight slides to it, the weak one follows the pointer.' },
    { demo: 'Alone', title: 'Alone', text: 'Without a list the row draws its own highlight. The whole row is a link and the button in it is a second target.' },
  ],
  parts: [
    {
      name: 'ItemList',
      text: 'A native list. It gives the rows their highlight or joins them like tiles.',
      props: [
        { name: 'variant', type: "'plain' | 'tiles'", default: "'plain'", text: 'Rows on the bare surface, or tiles 2 px apart with round corners on the outside.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Text, picture and the controls inside.' },
        { name: 'sliding', type: "'stretch' | 'glide' | 'bounce' | 'off'", default: 'inherited', text: 'How the highlight of a plain list travels.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'Items.' },
      ],
    },
    {
      name: 'Item',
      text: 'One row. With href it is a link, with onClick a button, without both it only shows.',
      props: [
        { name: 'title', type: 'ReactNode', required: true, text: 'One line. When it does not fit, the rest is in the browser tooltip.' },
        { name: 'description', type: 'ReactNode', text: 'Gray text under the title. It wraps.' },
        { name: 'icon', type: 'ReactNode', text: 'An icon in the line of the title.' },
        { name: 'media', type: 'ReactNode', text: 'An Avatar, an image or a drawing in a square two lines tall.' },
        { name: 'badge', type: 'ReactNode', text: 'A Badge after the title.' },
        { name: 'trail', type: 'ReactNode', text: 'A date, a number or a state at the end.' },
        { name: 'actions', type: 'ReactNode', text: 'Buttons, a menu or a switch at the end. They stay separate from the row.' },
        { name: 'href, link', type: 'string, ComponentType', text: 'Makes the row a link; link takes the anchor of your router.' },
        { name: 'onClick', type: '(event: MouseEvent) => void', text: 'Without href it makes the row a button.' },
        { name: 'current', type: 'boolean', default: 'false', text: 'Marks the row that is open.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims a row that opens something and blocks it.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'For a row outside a list.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Goes to the next row that opens something, then to the buttons in it.'],
    ['Enter', 'Opens the row.'],
    ['Space', 'Runs a row that is a button.'],
  ],
  pillars: [
    'Size: the picture is exactly as tall as the title and one line of the description.',
    'Shape: the tiles read the same joint as a button group. The picture is concentric with the row.',
    'Space: in a card the highlight reaches into the padding, so the text stays in line with the title.',
    'Sliding: the highlight travels up and down without stretching.',
    'State: a row appears in one frame under the pointer and fades out in 150 ms.',
  ],
}

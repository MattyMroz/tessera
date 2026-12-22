import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'link-field',
  title: 'Link field',
  group: 'Inputs',
  summary: 'A field for one address. As soon as it is complete it turns into a chip with the name of the site, which opens, copies and goes away with one press.',
  use: ['The source of a text, a link to a call, a portfolio.', 'A short row of links under a note.'],
  avoid: ['Links that nobody changes here. Use Link.', 'An e-mail or a path to a file. Use Input.', 'Many short words. Use Tag field.'],
  variants: [
    {
      id: 'A',
      demo: 'Chip',
      title: 'Chip in the field',
      good: ['The field keeps its size in every state, so a form does not move.', 'The name of the site stands out and the rest of the address stays beside it.'],
      bad: ['An address never fills the field, so a long form looks a little empty.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Pill',
      title: 'Pill',
      good: ['Takes only the room of the name, so several links stand in one row.', 'Empty, it is as small as a button.'],
      bad: ['Its width changes with the state, so everything after it in the row moves.', 'The path is hidden until you press it.'],
    },
    {
      id: 'C',
      demo: 'WithPage',
      title: 'With the page',
      good: ['Shows what is behind the link before you open it.', 'The picture and the text belong to the field, not to a card somewhere below.'],
      bad: ['Seven times higher than a field.', 'Needs a picture and a title, which the app has to find.'],
    },
  ],
  examples: [
    { demo: 'Reading', title: 'The app reads the page', text: 'Write any address and press Enter. The field never touches the network: it tells the app the address and shows what the app sends back.' },
    { demo: 'Sources', title: 'A row of links', text: 'One pill for every link and an empty one at the end. Removing the text removes the link.' },
    { demo: 'Wrong', title: 'Not an address', text: 'The text stays, so it can be corrected. The words of the error come from the labels and stand in FieldError.' },
    { demo: 'States', title: 'Empty, titled, waiting, only to read, off', text: 'A known title takes the place of the path. While the app reads the page, a spinner stands in the place of the icon.' },
  ],
  parts: [
    {
      name: 'LinkField',
      text: 'One address. In a Field it takes the label, the description and the error from it. Other props go to the input.',
      props: [
        { name: 'placeholder', type: 'string', required: true, text: 'What stands in the empty field.' },
        { name: 'labels', type: 'LinkFieldLabels', required: true, text: 'Words for paste, confirm, wrong, open, copy, copied, notCopied and remove.' },
        { name: 'value, defaultValue', type: 'string', text: 'Controlled or starting address. An empty text means no link.' },
        { name: 'onValueChange', type: '(address: string) => void', text: 'A complete address with its protocol, or an empty text after removing. Never an unfinished one.' },
        { name: 'page', type: '{ icon, title, description, image }', text: 'What the app knows about the page, all of it optional. The icon and the image are addresses of pictures.' },
        { name: 'loading', type: 'string', text: 'What the app waits for. Shows a spinner in the place of the icon.' },
        { name: 'variant', type: "'field' | 'pill' | 'card'", default: "'field'", text: 'A chip in a field, a pill as wide as the name, or a field with the page under it.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height, text, chip and buttons together.' },
        { name: 'aria-label', type: 'string', text: 'Name of the field. Not needed next to a FieldLabel.' },
      ],
    },
  ],
  keys: [
    ['Enter', 'Turns a complete address into a chip. On a chip it sends the form around the field.'],
    ['Letters', 'On a chip start a new address, because the whole old one is selected.'],
    ['Arrows, Home, End', 'On a chip show the address again and let you change it.'],
    ['Escape', 'Brings back the last address.'],
    ['Delete, Backspace', 'On a chip remove the address.'],
    ['Control C, Control V', 'Copy the whole address and paste another one in its place.'],
    ['Tab', 'Stops on the chip, which opens the page with Enter, and then on the field.'],
  ],
  pillars: [
    'Size: the height of Input. The chip is lower by the same rim above, below and at the side, like the keys of Shortcut field.',
    'Shape: the chip and the cross share their center with the round ends of the field. The page under the field is joined to it like the tiles of a list.',
    'State: the arrow in the button turns black when the address is complete.',
    'Motion: the change from text to chip takes one frame. The chip gives way under the pointer like every button.',
  ],
}

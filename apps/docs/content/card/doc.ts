import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'card',
  title: 'Card',
  group: 'Display',
  summary: 'A surface for one thing, with the same distance from its content to every edge.',
  use: ['A title, a few facts and the actions that belong to them.', 'A group of fields that is saved together.'],
  avoid: ['It asks a question and waits for the answer. Use Dialog.', 'It reports a problem or a result. Use Alert.'],
  variants: [
    {
      id: 'A',
      demo: 'Raised',
      title: 'Raised',
      good: ['Stands out in both modes by its fill and shadow alone.'],
      bad: ['A page full of them has no quiet place left.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Base',
      title: 'Base',
      good: ['Quieter, for a card that lies straight on the page.'],
      bad: ['In dark mode it almost disappears on another surface.'],
    },
    {
      id: 'C',
      demo: 'Corner',
      title: 'Action in the corner',
      good: ['One row shorter, good for a list of cards.'],
      bad: ['Room for one short action only.'],
    },
    {
      id: 'D',
      demo: 'Whole',
      title: 'The card is a link',
      good: ['The whole surface is the target, so it is easy to hit.'],
      bad: ['No button or field can stand inside it.'],
    },
  ],
  examples: [
    { demo: 'Fields', title: 'Fields', text: 'Fields share the columns of the card, so every control starts on one line and has one width.' },
    { demo: 'Links', title: 'Cards as links', text: 'With href the card is one link and takes its name from the text inside.' },
    { demo: 'Narrow', title: 'In a narrow column', text: 'With container the actions stack when the card itself is narrow, not the window.' },
  ],
  parts: [
    {
      name: 'Card',
      text: 'The surface. It takes a header, any content and actions, in this order.',
      props: [
        { name: 'level', type: "'raised' | 'base'", default: "'raised'", text: 'Fill and shadow: raised over other surfaces, or level with the page.' },
        { name: 'container', type: 'boolean', default: 'false', text: 'Actions and fields react to the width of the card. The parent has to set that width.' },
        { name: 'href', type: 'string', text: 'Renders the whole card as a link.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'CardHeader, content and CardActions.' },
      ],
    },
    {
      name: 'CardHeader',
      text: 'The title line. The action stands at its end and moves under it when there is no room.',
      props: [
        { name: 'title', type: 'ReactNode', required: true, text: 'The heading of the card.' },
        { name: 'level', type: '1 | 2 | 3 | 4', required: true, text: 'Place of the title in the outline of the page. It does not change the look.' },
        { name: 'description', type: 'ReactNode', text: 'A gray line under the title.' },
        { name: 'action', type: 'ReactNode', text: 'A button or a badge in the corner.' },
      ],
    },
    {
      name: 'CardActions',
      text: 'The buttons at the end of the card.',
      props: [{ name: 'children', type: 'ReactNode', required: true, text: 'Buttons, the main one last. They wrap when they do not fit.' }],
    },
  ],
  keys: [
    ['Tab', 'Moves to the card when it is a link.'],
    ['Enter', 'Opens the link.'],
  ],
  pillars: [
    'Space: the padding and the gaps between the parts come from the density setting.',
    'Shape: a quarter of the corner radius is added to the padding, and it is measured from the letters.',
    'Depth: raised and base are two levels of one scale. No level draws an outline.',
    'Focus: a card with href shows its ring outside, over its shadow.',
  ],
}

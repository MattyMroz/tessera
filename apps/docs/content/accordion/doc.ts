import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'accordion',
  title: 'Accordion',
  group: 'Layout',
  summary: 'A stack of titles that open the text under them. The height changes in one frame and the text fades in, so nothing on the page drags along.',
  use: ['Questions and answers, where each reader needs one or two.', 'Groups of settings or filters in a narrow panel.'],
  avoid: ['Text everyone has to read. Leave it open on the page.', 'Views people switch between. Use Tabs.', 'One title alone in a card. Use a Button that shows more.'],
  variants: [
    {
      id: 'A',
      demo: 'Plain',
      title: 'Plain',
      good: ['The calmest one: space alone parts the sections.', 'Titles line up with a list or a menu above them.'],
      bad: ['Many short sections in a row can read as a list of links.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Lines',
      title: 'Lines',
      good: ['Shows at once where a long answer ends.'],
      bad: ['One more set of lines on a page that has a table.'],
    },
    {
      id: 'C',
      demo: 'InCard',
      title: 'In a card',
      good: ['One island: fits a side panel next to other cards.'],
      bad: ['A card inside a card when the page is made of cards already.'],
    },
  ],
  examples: [
    { demo: 'Filters', title: 'Several at once', text: 'With multiple any number of sections stays open. Here the page holds them, so one button opens or closes all.' },
    { demo: 'Order', title: 'Icons and larger titles', text: 'The text starts under the title, not under the icon. A section that is not ready yet is disabled.' },
  ],
  parts: [
    {
      name: 'Accordion',
      text: 'The stack and its highlight.',
      props: [
        { name: 'level', type: '1 | 2 | 3 | 4', required: true, text: 'Heading level of the titles, one below the heading above them.' },
        { name: 'multiple', type: 'boolean', default: 'false', text: 'Lets several sections stay open. Without it, opening one closes the other.' },
        { name: 'value, defaultValue', type: 'string[]', default: '[]', text: 'Controlled or starting open sections.' },
        { name: 'onValueChange', type: '(value: string[]) => void', text: 'The open sections after every change.' },
        { name: 'variant', type: "'plain' | 'lines' | 'card'", default: "'plain'", text: 'Space, lines, or one raised card around the stack.' },
        { name: 'hiddenUntilFound', type: 'boolean', default: 'false', text: 'Keeps closed text in the page, so the search of the browser finds it and opens its section.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height of a title and the size of all text.' },
        { name: 'sliding', type: "'stretch' | 'glide' | 'bounce' | 'off'", default: 'inherited', text: 'How the highlight travels.' },
      ],
    },
    {
      name: 'AccordionItem',
      text: 'One section.',
      props: [
        { name: 'value', type: 'string', required: true, text: 'Tells the sections apart.' },
        { name: 'title', type: 'ReactNode', required: true, text: 'The title. A long one wraps.' },
        { name: 'icon', type: 'ReactNode', text: 'An icon before the title.' },
        { name: 'trail', type: 'ReactNode', text: 'A count or a badge before the arrow.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Dims the title; the section stays as it is.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'What opens under the title.' },
      ],
    },
  ],
  keys: [
    ['Tab, Shift + Tab', 'The next or the previous title. The highlight goes with the focus.'],
    ['Enter, Space', 'Opens or closes the section.'],
  ],
  pillars: [
    'Size: a title of one line is as high as a button of the same size.',
    'Sliding: one highlight travels between the titles, over the open text.',
    'Motion: the arrow makes half a turn in 250 ms while the text fades in; closing is instant.',
    'Space: the text starts exactly under the first letter of the title.',
  ],
}

import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'preview-card',
  title: 'Preview card',
  group: 'Overlays',
  summary: 'A card that shows what is behind a link or who a person is, and flies from link to link instead of closing and opening again.',
  use: [
    'Links to pages, chapters or files, when a glance saves the visit.',
    'Names of people, wherever they are mentioned.',
    'A row of numbers that says nothing by itself, such as pages.',
  ],
  avoid: [
    'Anything people need to click or read to go on: a finger and a screen reader never get here. Use Popover.',
    'The name of an icon button or a short hint. Use Tooltip.',
    'A text that repeats the link.',
  ],
  variants: [
    {
      id: 'A',
      demo: 'Arrow',
      title: 'With an arrow',
      good: ['The arrow says which of the links on the line the card belongs to.', 'One shape with the card, like the tooltip.'],
      bad: ['One more small thing to look at.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Plain',
      title: 'Without an arrow',
      good: ['The calmest, the same outline as a menu.', 'Fits when the links stand far apart.'],
      bad: ['In a dense text it is a guess which link it came from.'],
    },
    {
      id: 'C',
      demo: 'Picture',
      title: 'With a picture on top',
      good: ['A page or a chapter is recognized by its cover sooner than by its name.', 'The place of the picture is there before it loads, so the card does not jump.'],
      bad: ['Needs a picture for every link.', 'Covers a lot of the text under the link.'],
    },
  ],
  examples: [
    { demo: 'Preview', title: 'People and chapters in a sentence', text: 'All links share one card. Go from one to the next and it flies there with new content.' },
    { demo: 'Pages', title: 'Pages by number', text: 'A number says nothing, a picture does. The card stays open while the pointer moves along the row.' },
    { demo: 'Address', title: 'Beside a button', text: 'The card takes the side that is asked for and flips when there is no room.' },
  ],
  parts: [
    {
      name: 'PreviewCard',
      text: 'Wraps one link or button and gives it a card.',
      props: [
        { name: 'content', type: 'ReactNode', required: true, text: 'What the card shows. It is mounted when the card opens, so it may load its own data.' },
        { name: 'children', type: 'ReactElement', required: true, text: 'The Link or Button it belongs to.' },
        { name: 'side', type: "'bottom' | 'top' | 'right' | 'left'", default: "'bottom'", text: 'The side it opens to. It flips when it does not fit.' },
        { name: 'arrow', type: 'boolean', default: 'true', text: 'The arrow towards the link.' },
      ],
    },
    {
      name: 'PreviewCardGroup',
      text: 'Gives every PreviewCard inside one shared card that flies between them. Renders nothing itself.',
      props: [
        { name: 'side', type: "'bottom' | 'top' | 'right' | 'left'", default: "'bottom'", text: 'The side for all of them.' },
        { name: 'arrow', type: 'boolean', default: 'true', text: 'The arrow towards the current link.' },
      ],
    },
    {
      name: 'PreviewCardHeader',
      text: 'The name and a line under it, with an avatar beside them when it is a person.',
      props: [
        { name: 'title', type: 'ReactNode', required: true, text: 'The name.' },
        { name: 'description', type: 'ReactNode', text: 'One line about it: a role, an address, a state.' },
        { name: 'avatar', type: 'ReactNode', text: 'An Avatar of size xl.' },
      ],
    },
    {
      name: 'PreviewCardMedia',
      text: 'A picture at the top, 16:9, cut to fit.',
      props: [
        { name: 'src', type: 'string', required: true, text: 'Address of the picture. When it does not load, its place stays empty.' },
        { name: 'srcSet, sizes', type: 'string', text: 'The same as on an img.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'On the link: shows the card after the same delay as the pointer. The focus stays on the link.'],
    ['Escape', 'Hides the card.'],
    ['Enter', 'Follows the link, as without a card.'],
  ],
  pillars: [
    'Shape: the picture is concentric with the card, 8 px inside it.',
    'Motion: enters like a tooltip in 150 ms and flies to the next link in 100 ms; the link itself never moves.',
    'Depth: the overlay level, solid under every material, with the shadow of the arrow drawn into the one of the card.',
    'Type: the title and the description of a popover.',
  ],
}

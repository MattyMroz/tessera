import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'choice-card',
  title: 'Choice card',
  group: 'Inputs',
  summary: 'Options that need a sentence, a price or a picture. The chosen card comes up, the others stay flat.',
  use: ['Two to six options that people compare: plans, deliveries, extras.', 'An option that is easier to recognize in a picture than by its name.'],
  avoid: ['A name says everything. Use Radio, Checkbox or Toggle group.', 'A long list of options. Use Select or Combobox.'],
  variants: [
    {
      id: 'A',
      demo: 'Cut',
      title: 'Cut corner',
      good: ['The corner bends around the mark at the same distance all the way.', 'The price stands opposite the mark, so prices are easy to compare.'],
      bad: ['One line taller than the others.', 'The shape is strong, so one screen can hold only one such group.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Row',
      title: 'Mark in the row',
      good: ['Reads like a list of radios, known to everyone.', 'The lowest one for a narrow panel.'],
      bad: ['The text starts further from the edge.'],
    },
    {
      id: 'C',
      demo: 'Slide',
      title: 'Sliding plate',
      good: ['The eye follows the plate from the old choice to the new one.', 'No marks, so the text has the whole card.'],
      bad: ['Works for one choice only.', 'Without a choice nothing says that these are options.'],
    },
    {
      id: 'D',
      demo: 'Picture',
      title: 'With a picture',
      good: ['Recognized before the title is read.', 'The picture is cut around the mark together with the card.'],
      bad: ['Every option needs a picture of the same shape.', 'Hides a detail in the upper corner of the picture.'],
    },
  ],
  examples: [
    { demo: 'Total', title: 'Several at once', text: 'With multiple every card is a checkbox. The page holds the values and counts the price.' },
    { demo: 'Reading', title: 'Three pictures', text: 'columns sets the cards side by side. On a narrow page they stand one under another.' },
    { demo: 'InForm', title: 'In a form', text: 'A field gives the group its name and its error. Press Continue without a plan.' },
  ],
  parts: [
    {
      name: 'ChoiceCardGroup',
      text: 'The group: one of many, or several with multiple.',
      props: [
        { name: 'children', type: 'ReactNode', required: true, text: 'ChoiceCard elements.' },
        { name: 'multiple', type: 'boolean', default: 'false', text: 'Several cards at once. The value is then a list.' },
        { name: 'value, defaultValue', type: 'string | string[]', text: 'Controlled or starting choice.' },
        { name: 'onValueChange', type: '(value) => void', text: 'The new choice.' },
        { name: 'variant', type: "'cut' | 'row' | 'slide'", default: "'cut'", text: 'Where the mark stands. slide has no marks and needs a single choice.' },
        { name: 'columns', type: '1 | 2 | 3 | 4', default: '1', text: 'Cards side by side. A page narrower than 400 px has one column.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Letters and mark together.' },
        { name: 'sliding', type: "'stretch' | 'glide' | 'bounce' | 'off'", default: 'inherited', text: 'How the plate travels. Only for slide.' },
        { name: 'aria-label', type: 'string', text: 'Name of the group. Inside a Field the label of the field names it.' },
        { name: 'name, required, disabled', type: 'string, boolean, boolean', text: 'As in a native field.' },
      ],
    },
    {
      name: 'ChoiceCard',
      text: 'One option. The whole card is the target.',
      props: [
        { name: 'value', type: 'string', required: true, text: 'The value of the option.' },
        { name: 'title', type: 'ReactNode', required: true, text: 'The name of the option, also for a screen reader.' },
        { name: 'description', type: 'ReactNode', text: 'What the option means.' },
        { name: 'trail', type: 'ReactNode', text: 'A price or another short fact at the end.' },
        { name: 'media', type: 'ReactNode', text: 'A picture over the text, from edge to edge.' },
        { name: 'disabled', type: 'boolean', default: 'false', text: 'Shows the option, but it cannot be chosen.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'To the chosen card, or to every card with multiple.'],
    ['Arrows', 'Move the choice to the next card, except with multiple.'],
    ['Space', 'Chooses the card, or turns it on and off with multiple.'],
  ],
  pillars: [
    'Shape: the radius of the cut is half of the mark and the gap around it. The two small arcs at the edges come from the same circle.',
    'Depth: a chosen card is a raised surface, the others are a quiet fill. There is no outline.',
    'Sliding: the first edge of the plate leads and the second one catches up. In a column the plate keeps its size.',
    'Motion: the whole card gives way by three percent, together with its mark.',
  ],
}

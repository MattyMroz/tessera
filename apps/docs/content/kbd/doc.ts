import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'kbd',
  title: 'Kbd',
  group: 'Display',
  summary: 'A keyboard key drawn as a raised cap, alone or joined into a shortcut.',
  use: ['A shortcut next to the action it runs.', 'A key named in a sentence: give it size="xs".'],
  avoid: ['A key that can be clicked. Use Button.', 'Text to copy or type, such as a command. Use Code.'],
  variants: [
    {
      id: 'A',
      demo: 'Separate',
      title: 'Caps with a plus',
      good: ['Every key is visible, and the plus says they are held together.'],
      bad: ['About a third wider than the same keys on one cap.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'SideBySide',
      title: 'Caps side by side',
      good: ['Quieter, because nothing stands between the keys.'],
      bad: ['Can be read as keys pressed one after another.'],
    },
    {
      id: 'C',
      demo: 'Together',
      title: 'One cap',
      good: ['One calm shape, good at the end of a search field.'],
      bad: ['No keyboard has a key with this name.'],
    },
    {
      id: 'D',
      demo: 'Plain',
      title: 'Text without a cap',
      good: ['The lightest one, for a long column of shortcuts.'],
      bad: ['Does not look like a key in the middle of a sentence.'],
    },
  ],
  examples: [
    { demo: 'Shortcuts', title: 'List of shortcuts', text: 'The names of keys are plain words, because the mono font has no Mac symbols.' },
    { demo: 'Sentence', title: 'In a sentence', text: 'The xs cap is lower than a line of text, so it fits into one.' },
    { demo: 'InTooltip', title: 'In a tooltip', text: 'Point at the button. The cap keeps its own fill, so it reads on a tooltip of the opposite color.' },
  ],
  parts: [
    {
      name: 'Kbd',
      text: 'One key as children, or a shortcut as keys. It takes every native kbd prop except className and style.',
      props: [
        { name: 'children', type: 'ReactNode', text: 'One key. Give either children or keys.' },
        { name: 'keys', type: 'readonly string[]', text: 'Keys held together: a cap for each, with a plus between them.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Height and text of the cap, the same scale as a button.' },
      ],
    },
  ],
  keys: [],
  pillars: [
    'Size: the cap has the height of a button of the same size, and one letter makes it as wide as it is tall.',
    'Depth: a raised fill with a soft shadow, without an outline.',
    'Type: the mono font, so names with the same number of letters make caps of the same width.',
    'Color: the cap brings its own fill and text, so it does not depend on what it stands on.',
  ],
}

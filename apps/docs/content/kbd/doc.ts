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
      demo: 'Joined',
      title: 'One cap',
      good: ['One calm shape for the whole shortcut. The plus inside is quieter than the keys.'],
      bad: ['Looks less like the keys of a keyboard.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Apart',
      title: 'Caps side by side',
      good: ['Every key looks like a key.'],
      bad: ['Can be read as keys pressed one after another.'],
    },
    {
      id: 'C',
      demo: 'Plus',
      title: 'Caps with a plus',
      good: ['Every key is visible, and the plus says they are held together.'],
      bad: ['The widest one, and the most shapes for the eye to join.'],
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
    { demo: 'InSearch', title: 'In a search field', text: 'The sm cap stands at the end of the field with the same gap on three sides.' },
  ],
  parts: [
    {
      name: 'Kbd',
      text: 'One key as children, or a shortcut as keys. It takes every native kbd prop except className and style.',
      props: [
        { name: 'children', type: 'ReactNode', text: 'One key. Give either children or keys.' },
        { name: 'keys', type: 'readonly string[]', text: 'Keys held together, in the order they are pressed.' },
        { name: 'variant', type: "'joined' | 'apart' | 'plus'", default: "'joined'", text: 'How the keys share caps: one for all, one each, or one each with a plus between them.' },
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

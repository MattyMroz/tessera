import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'code',
  title: 'Code',
  group: 'Display',
  summary: 'Code in a sentence or in a block that scrolls inside its own frame.',
  use: ['A name from the code in a sentence: Code.', 'A command or a file to read and copy: CodeBlock.'],
  avoid: ['A key to press. Use Kbd.', 'Code to change. Use Textarea or an editor.'],
  variants: [
    {
      id: 'A',
      demo: 'WithHeader',
      title: 'Block with a header',
      good: ['Says which file it is and gives a copy button its place.'],
      bad: ['Heavy for one short line.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Alone',
      title: 'Block alone',
      good: ['Nothing but the code, for a page that names the file in its text.'],
      bad: ['The reader has to select the code to copy it.'],
    },
    {
      id: 'C',
      demo: 'Inline',
      title: 'In a sentence',
      good: ['Marks a name without breaking the line.'],
      bad: ['More than two in a sentence make it spotty.'],
    },
  ],
  examples: [
    { demo: 'Command', title: 'A command to copy', text: 'The icon confirms the copy in place, so the button keeps its width.' },
    { demo: 'LongLine', title: 'A long line', text: 'Lines keep their breaks. A line longer than the block scrolls inside it.' },
    { demo: 'Colors', title: 'Colors of the code', text: 'The block does not read the code. Split it by hand or with a highlighter and give every part its kind.' },
  ],
  parts: [
    {
      name: 'CodeBlock',
      text: 'A frame with an optional header and the code in a pre. Other props go to the pre.',
      props: [
        { name: 'title', type: 'ReactNode', text: 'Name of the file or of the place, such as Terminal.' },
        { name: 'action', type: 'ReactNode', text: 'A button at the end of the header.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'The code. A span with data-slot="token" and data-token colors a word, name, string, number, sign or comment.' },
      ],
    },
    {
      name: 'Code',
      text: 'A code element in a line of text. It takes every native code prop except className and style.',
      props: [{ name: 'children', type: 'ReactNode', text: 'A name, a value or a short expression.' }],
    },
  ],
  keys: [
    ['Tab', 'Moves to the button in the header, then to the code.'],
    ['Arrow left, Arrow right', 'Scroll a line that is longer than the block.'],
  ],
  pillars: [
    'Color: four inks with one lightness and one saturation, a set for each mode. Signs and comments are gray.',
    'Type: the mono font at 12/20, looser than other text of this size.',
    'Depth: the code lies on the sunken level, the header on the level around it.',
    'Space: the padding of the code is the padding of a card.',
    'Focus: the ring of the code goes inside the frame.',
  ],
}

import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Code',
  group: 'Content',
  summary: 'A piece of code on its own plate, with colored words, the name of the file and one button that copies all of it.',
  inRow: false,
  parts: {
    Code: {
      children: 'The code itself, as one text. The button copies exactly this text.',
      language: 'The language whose words get colors. Without it the code stays in ink.',
      title: 'The name of the file or of the place, for example Terminal. Without it the plate shows the language.',
      copyLabel: 'The name of the copy button for screen readers. Without it there is no button.',
      copiedLabel: 'What a screen reader says after the code is copied.',
    },
  },
  examples: [
    { demo: 'Component', title: 'A component', text: 'The words of the page stay plain, even when they look like words of the language.' },
    { demo: 'LongLine', title: 'Long lines', text: 'A long line scrolls inside the plate, and code never breaks.' },
    { demo: 'WithoutTitle', title: 'Without a title', text: 'The language stands in place of the name. A log needs neither.' },
    { demo: 'Extremes', title: 'Edges', text: 'A very long name of a file and a file with nothing inside.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Goes to the copy button, and then to the code when it is wider than the plate.' },
    { keys: '← →', does: 'Scroll the code that has focus.' },
  ],
  sources: [
    {
      title: 'uiarc, Code block',
      url: 'https://uiarc.dev/components/code-block',
      took: 'The name of the file on the left, the copy button on the right, and long lines that scroll inside the block.',
    },
    { title: 'Shiki', url: 'https://shiki.style', took: 'The colors of the words are ready in the first paint, so the code does not blink.' },
    { title: 'GitHub', url: 'https://github.com/primer/github-vscode-theme', took: 'The five colors, and which words get them.' },
  ],
}

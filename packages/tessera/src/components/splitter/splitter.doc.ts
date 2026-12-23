import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Splitter',
  group: 'Layout',
  summary: 'Two panes and an edge between them that the hand moves.',
  inRow: false,
  parts: {
    Splitter: {
      label: 'The name of the edge for a screen reader. Name it after the first pane.',
      start: 'The first pane. It gets the whole room of the pane, and long content scrolls inside it.',
      end: 'The second pane.',
      axis: 'Row puts the panes side by side, column one under the other. A column takes its height from the place where it stands.',
      line: 'A line instead of a gap, for two parts of one surface.',
      leastStart: 'The least size of the first pane, a name from the pillar of layout.',
      leastEnd: 'The least size of the second pane.',
      collapse: 'Which pane closes when the hand goes past a half of its least size.',
      value: 'The share of the first pane from 0 to 1, when the app decides. A pane that may close is closed at 0 or at 1.',
      defaultValue: 'The share at the start. A double click on the edge brings it back.',
      onValueChange: 'Runs with every new share, also while the edge is in the hand.',
      onValueCommit: 'Runs once, when the hand lets go or a key is pressed. Save the layout here.',
    },
  },
  examples: [
    { demo: 'OneSurface', title: 'Two parts of one surface', text: 'A line stands between them. A gap is for two surfaces.' },
    { demo: 'Closing', title: 'A pane that closes', text: 'The hand, Enter and the app close the same pane, and it comes back as wide as it was.' },
    { demo: 'Saved', title: 'Saving the layout', text: 'The share changes all the time, and is saved when the hand lets go.' },
    { demo: 'Extremes', title: 'Edges', text: 'Long words, a closed pane, a share past the end and an empty pane.' },
  ],
  keyboard: [
    { keys: 'Arrows', does: 'Move the edge by one step, and by ten with Shift.' },
    { keys: 'Home and End', does: 'The least size of the first pane and of the second one.' },
    { keys: 'Enter', does: 'Closes the pane that may close, and opens it where it was.' },
    { keys: 'Escape', does: 'Gives the old share back while the edge is in the hand.' },
    { keys: 'Alt', does: 'Lets the edge pass a quarter, a half and three quarters without a stop.' },
  ],
  sources: [
    {
      title: 'WAI-ARIA, window splitter',
      url: 'https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/',
      took: 'A separator with a value, named after the first pane, and all its keys.',
    },
    {
      title: 'rezailmi, a handle that waits for the pointer',
      url: 'https://x.com/rezailmi/status/2117627221812875415',
      took: 'Nothing in the gap until the pointer comes, then one short line.',
    },
    {
      title: 'uiarc resizable panels',
      url: 'https://uiarc.dev/components/resizable-panels',
      took: 'The edge goes with the hand one to one, a pane closes when it gets too small, and a double click brings the first share back.',
    },
  ],
  exceptions: [
    {
      what: 'measures',
      file: 'splitter-drive.ts',
      reason: 'The edge follows the hand without a render, so the size of a pane is written where the browser can lay it out within one frame.',
    },
    { what: 'size', kilobytes: 4.5, reason: 'The magnets, the keys, the closing and the least sizes stand in no library that Tessera uses.' },
  ],
}

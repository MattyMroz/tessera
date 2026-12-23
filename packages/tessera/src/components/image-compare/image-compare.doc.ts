import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Image compare',
  group: 'Content',
  summary: 'Two pictures of the same thing in one place, and a line between them that the hand moves.',
  inRow: false,
  parts: {
    ImageCompare: {
      label: 'What the line decides, for screen readers, for example how much of the original is shown.',
      before: 'The picture before the line: its address, its words for screen readers and its name under the place.',
      after: 'The picture after the line.',
      ratio: 'The width of the place divided by its height. Both pictures fill it.',
      value: 'The share of the first picture from 0 to 1, when the app decides.',
      defaultValue: 'The share at the start. A double click on the grip brings it back.',
      onValueChange: 'Runs with every new share, also while the line is in the hand.',
      onValueCommit: 'Runs once, when the hand lets go or a key is pressed.',
    },
  },
  examples: [
    { demo: 'Controlled', title: 'Led by the app', text: 'Buttons show one page, the other one, or both.' },
    { demo: 'Extremes', title: 'Edges', text: 'One picture alone, a picture on the way beside one that cannot be loaded, and a square place.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Comes to the grip.' },
    { keys: 'Arrows', does: 'Move the line by one step, and by ten with Shift.' },
    { keys: 'Page Up and Page Down', does: 'Move the line by ten steps.' },
    { keys: 'Home and End', does: 'Show only the second picture, or only the first one.' },
    { keys: 'Escape', does: 'Gives the old share back while the line is in the hand.' },
  ],
  sources: [
    {
      title: 'uiarc, Image compare',
      url: 'https://uiarc.dev/components/image-compare',
      took: 'A white line with a round grip, the line that comes to a click anywhere in the picture, and the keys of a slider.',
    },
    {
      title: 'react-compare-slider',
      url: 'https://github.com/nerdyman/react-compare-slider',
      took: 'A finger that goes down the page scrolls it and does not take the line.',
    },
  ],
}

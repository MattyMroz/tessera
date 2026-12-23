import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Slider',
  group: 'Choices',
  summary: 'A number, or a pair of them, on a way from the least to the most.',
  inRow: true,
  parts: {
    Slider: {
      label: 'The name over the track, and the name for a screen reader.',
      bare: 'Shows the track alone. The name stays for a screen reader.',
      aside: 'Puts the name beside the track when there is room.',
      range: 'Two grips and a pair of numbers.',
      lowLabel: 'What a screen reader calls the first grip of a range.',
      highLabel: 'What a screen reader calls the second grip of a range.',
      value: 'The number, when the app decides. A range takes a pair.',
      defaultValue: 'The number at the start.',
      onValueChange: 'Runs with every new number, also while the tile is in the hand.',
      onValueCommit: 'Runs once, when the hand lets go or a key is pressed.',
      min: 'The least number.',
      max: 'The biggest number.',
      step: 'The distance between two numbers that can be chosen.',
      dots: 'Shows a dot for every step. Good for up to ten steps.',
      format: 'Writes the number for the reader, for example with a unit.',
      hint: 'A quiet line under the track.',
      name: 'The name under which a form sends the number.',
      disabled: 'Takes the slider out of use.',
    },
  },
  examples: [
    { demo: 'Span', title: 'A range', text: 'The nearer grip answers, and one never passes the other.' },
    { demo: 'Commit', title: 'Saving once', text: 'The number changes all the time, and is saved when the hand lets go.' },
    { demo: 'Limit', title: 'A limit of the app', text: 'The tile follows the hand, and goes back to the number that the app keeps.' },
    { demo: 'InForm', title: 'In a form', text: 'A form sends the number, and brings the first one back on reset. A range sends two.' },
    { demo: 'Aside', title: 'Name beside', text: 'For settings with many short names.' },
    { demo: 'Extremes', title: 'Edges', text: 'The least, the most, off, no space between two grips, and a long name.' },
  ],
  keyboard: [
    { keys: 'Arrows', does: 'One step, and ten with Shift.' },
    { keys: 'Page Up and Page Down', does: 'Ten steps.' },
    { keys: 'Home and End', does: 'The least and the biggest number.' },
    { keys: 'Enter', does: 'Saves a typed number. A double click on the number starts the typing.' },
    { keys: 'Escape', does: 'Gives the old number back while typing or dragging.' },
  ],
  sources: [
    {
      title: 'Jamie Merrill, a slider with a raised tile',
      url: 'https://x.com/Jamie_Merrill/status/2132209388937171436',
      took: 'A tile with a line inside the track, dots where the line will stand, the name on the left and a number to type on the right.',
    },
  ],
}

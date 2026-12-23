import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Group',
  group: 'Layout',
  summary: 'A row, a column or a grid whose distance has a name, so nothing on a screen stands at a random place.',
  inRow: false,
  parts: {
    Group: {
      as: 'The tag to write, a plain box when nothing is given.',
      axis: 'A row or a column.',
      gap: 'The distance by its meaning: near between controls, stack between rows, inset between a title and its text.',
      columns: 'A grid: a number of equal columns, fit for tiles that lay themselves out, pairs for names and values, or a list of widths.',
      span: 'How many columns of the grid around it the group takes.',
      align: 'Where the children stand from left to right: start, center or end. Stretch makes them equally wide in a column and equally high in a row.',
      spread: 'Pushes the last child to the end, also when it went to the next line.',
      below: 'The width of the surface under which the children stand one under another.',
      size: 'The step of every control inside.',
      accent: 'The accent of everything inside.',
      dir: 'The way this part of the page reads, ltr or rtl, when the rest reads the other way. It turns the controls, their keys and all that they open. A plain box with dir turns the look and the dragging, but the keys still follow the page.',
      children: 'What stands in the group.',
    },
  },
  examples: [
    { demo: 'Column', title: 'Column and row', text: 'A question with its actions, built from three groups.' },
    { demo: 'Grid', title: 'Grid', text: 'Equal columns.' },
    { demo: 'FromTheRight', title: 'From right to left', text: 'One part of the page reads the other way: the first tile stands on the right, and the left arrow goes to the next one.' },
    { demo: 'Extremes', title: 'Edges', text: 'A row goes to the next line before it cuts a word, and the distance between its lines is the distance between its controls.' },
  ],
  keyboard: [],
  sources: [{ title: 'David on tiles that lay themselves out', url: 'https://x.com/davidm_ml/status/2131830099188371942', took: 'A grid without breakpoints.' }],
}

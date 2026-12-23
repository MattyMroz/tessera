import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Swatch',
  group: 'Choices',
  summary: 'One color out of a few, chosen by the color itself.',
  inRow: true,
  parts: {
    Swatch: {
      items: 'The colors. The title is the name of a color for screen readers, and the color is anything that CSS can read.',
      label: 'The name of the choice for screen readers, when no Field gives it.',
      value: 'The chosen color, when the app keeps it. Nothing chosen is null.',
      defaultValue: 'The color chosen at the start.',
      onValueChange: 'Runs with the id of the new color after every choice.',
      name: 'The name under which a form sends the id of the color.',
      required: 'The form does not go without a color.',
      disabled: 'Takes all the colors out of use.',
    },
  },
  examples: [
    { demo: 'Many', title: 'Many colors', text: 'The circles go to the next line, and the tick can be read on white, on black and on every color between them.' },
    { demo: 'InForm', title: 'In a form', text: 'A form without a color does not go, and a reset takes the choice back.' },
    { demo: 'Extremes', title: 'Edges', text: 'Nothing chosen, two colors that cannot be chosen, and all of them out of use.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Comes to the chosen color and leaves the group.' },
    { keys: 'Arrows', does: 'Choose the next or the previous color and go round at the end.' },
    { keys: 'Space', does: 'Chooses the first color when nothing is chosen yet.' },
  ],
  sources: [
    { title: 'uibrik, Color picker', url: 'https://uibrik.com/components/color-picker', took: 'The distance between the circles, and a choice that does not move the circles around it.' },
    { title: 'Mantine, ColorSwatch', url: 'https://mantine.dev/core/color-swatch/', took: 'A thin edge inside, so white on white and black on black still have a shape.' },
  ],
}

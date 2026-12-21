import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'heading',
  title: 'Heading',
  group: 'Display',
  summary: 'A heading: the level sets its place in the outline, the variant alone sets its look.',
  use: ['The title of a page, a section, a card or a dialog.', 'Every place a screen reader should be able to jump to.'],
  avoid: ['The name of a control or a value. Use Text with the label variant.', 'A word that should only look stronger inside a sentence.'],
  variants: [
    {
      id: 'A',
      demo: 'Title',
      title: 'Title',
      good: ['Fits a card, a dialog and a section without taking room.'],
      bad: ['Too close to the body text to open a page.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'ScreenTitle',
      title: 'Screen title',
      good: ['Separates the main sections of a long page.'],
      bad: ['Too loud inside a card.'],
    },
    {
      id: 'C',
      demo: 'Display',
      title: 'Display',
      good: ['Opens a page and is seen first.'],
      bad: ['Works once per page.'],
    },
    {
      id: 'D',
      demo: 'Hero',
      title: 'Hero',
      good: ['The first words of a website. They grow with the window, from 34 to 56 px.'],
      bad: ['Works once per site: a second one makes both ordinary.', 'Too big for an app.'],
    },
  ],
  examples: [
    { demo: 'PageHeader', title: 'Opening a page', text: 'The box ends at the letters, so the heading adds no space of its own and a badge stands in its middle.' },
    { demo: 'TwoLines', title: 'Two lines', text: 'A heading that wraps splits into lines of similar length, so one word is never left alone.' },
  ],
  parts: [
    {
      name: 'Heading',
      text: 'An h1, h2, h3 or h4. It takes every native heading prop except className and style.',
      props: [
        { name: 'level', type: '1 | 2 | 3 | 4', required: true, text: 'Place in the outline of the page. It does not change the look.' },
        { name: 'variant', type: "'title' | 'screen-title' | 'display' | 'hero'", default: "'title'", text: 'The look: 15, 20 or 28 px, or 34 to 56 px.' },
        { name: 'children', type: 'ReactNode', text: 'The text of the heading.' },
      ],
    },
  ],
  keys: [],
  pillars: [
    'Type: 15/20, 20/28 and 28/34, and a hero that follows the window, semibold, in the heading font of the typeset.',
    'Space: the box is trimmed to the capitals and the baseline, so gaps are measured from the letters.',
    'Color: inherited from the surface.',
  ],
}

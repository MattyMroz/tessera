import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Accordion',
  group: 'Lists',
  summary: 'Rows that open one under the other. The whole row answers, and what it opens stands on the line of the content.',
  inRow: false,
  parts: {
    Accordion: {
      multiple: 'Lets several sections stay open. Without it a new one closes the last one.',
      openItems: 'The values of the open sections, when the app decides.',
      defaultOpenItems: 'The values of the sections that are open at the start.',
      onOpenItemsChange: 'Runs with all open values when a section opens or closes.',
      level: 'The level of the titles among the headings of the page, 3 when nothing is given.',
      disabled: 'Takes every section out of use.',
      children: 'AccordionItem, one for every section.',
    },
    AccordionItem: {
      value: 'The name of the section in openItems.',
      title: 'What the row says. A long title takes more lines instead of being cut.',
      icon: 'An icon before the title.',
      end: 'A few quiet words before the chevron, for example a number.',
      disabled: 'Takes the section out of use.',
      children: 'What opens. Plain words are quiet; anything else keeps its look.',
    },
  },
  examples: [
    { demo: 'Several', title: 'Several open', text: 'For settings, where people compare sections. Icons and numbers stand in the row.' },
    { demo: 'StepByStep', title: 'The app opens the next one', text: 'The open sections are a list of values, so a button can open the next step.' },
    { demo: 'Extremes', title: 'Edges', text: 'A long title, a word without spaces, a section out of use and the last one open.' },
  ],
  keyboard: [
    { keys: 'Tab', does: 'Goes from title to title, and into what is open.' },
    { keys: 'Enter or Space', does: 'Opens the section, and closes it when it is open.' },
  ],
  sources: [
    {
      title: 'uiarc accordion',
      url: 'https://uiarc.dev/components/accordion',
      took: 'The whole row answers, the chevron stands at the end, and an answer never gets wider than a line that is easy to read.',
    },
    {
      title: 'Base UI accordion',
      url: 'https://base-ui.com/react/components/accordion',
      took: 'Titles are headings with a button inside, and a search of the browser opens the section with the found word.',
    },
    {
      title: 'Grachev, a chevron that turns over',
      url: 'https://x.com/23grach/status/2080652219792122322',
      took: 'The chevron turns while the content appears, and turns back from where it is.',
    },
  ],
}

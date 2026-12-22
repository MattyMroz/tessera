import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'carousel',
  title: 'Carousel',
  group: 'Display',
  summary: 'A row of slides that scrolls sideways, by finger, trackpad, mouse, arrow or key. It never moves by itself.',
  use: ['More cards or pictures than fit in the width: new stories, related pages.', 'One picture at a time, with the rest a step away.', 'The pages of a chapter, with a strip of small ones to jump between them.'],
  avoid: ['Things everyone has to see. Only the first slide is seen by all.', 'Views of one page. Use Tabs.', 'A long list to search or compare. Use a list or a table.'],
  variants: [
    {
      id: 'A',
      demo: 'Row',
      title: 'Row',
      good: ['Several slides at once, and a cut one says there are more.', 'An arrow turns a whole screen of them.', 'Quiet, so a page can have three.'],
      bad: ['The arrows need a heading to stand next to.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Focus',
      title: 'One in the middle',
      good: ['One picture has all the attention, its neighbours show the way.', 'The dark dot stretches to the next one, so the eye follows.'],
      bad: ['Costs height and shows one thing at a time.', 'Faded neighbours are hard to make out.'],
    },
    {
      id: 'C',
      demo: 'Gallery',
      title: 'With thumbnails',
      good: ['Any slide in one click, also the twentieth.', 'The full width belongs to the picture.'],
      bad: ['Needs a small picture for every slide.', 'The tallest of the three.'],
    },
  ],
  examples: [
    { demo: 'Pages', title: 'Pages of a chapter', text: 'The strip keeps the open page in the middle. Drag the page with the mouse, or press a small one.' },
    { demo: 'Site', title: 'On the front page of a site', text: 'Every card is a link. Drag the row by any of them and the link stays closed; a click opens it.' },
    { demo: 'FirstSteps', title: 'Held by the page', text: 'The page keeps the index, so the bars and the slides move together, whichever you use.' },
    { demo: 'Many', title: 'More than eight', text: 'A counter takes the place of the dots. Its widest text has its room from the start, so the arrows stay where they are.' },
  ],
  parts: [
    {
      name: 'Carousel',
      text: 'The whole thing. Every child is a slide.',
      props: [
        { name: 'aria-label', type: 'string', required: true, text: 'What the slides are.' },
        { name: 'previousLabel, nextLabel', type: 'string', required: true, text: 'Names of the arrows.' },
        { name: 'placeLabel', type: '(at: number, count: number) => string', required: true, text: 'A place in words: “2 of 6”.' },
        { name: 'variant', type: "'row' | 'focus' | 'single'", default: "'row'", text: 'Many side by side, one in the middle, or one at a time.' },
        { name: 'title', type: 'ReactNode', text: 'A heading over the slides, with the arrows at its end.' },
        { name: 'indicator', type: "'dots' | 'count' | 'none'", default: 'by the variant', text: 'None in a row, otherwise dots, or a counter above eight slides.' },
        { name: 'thumbs', type: 'ReactNode[]', text: 'One small picture per slide, instead of the indicator.' },
        { name: 'value, defaultValue', type: 'number', default: '0', text: 'Index of the shown slide.' },
        { name: 'onValueChange', type: '(value: number) => void', text: 'The new index, also while scrolling.' },
        { name: 'roleLabels', type: '{ carousel, slide }', text: 'What a screen reader calls the parts, in the language of the page.' },
        { name: 'size, sliding', type: "'xs' … 'xl', 'stretch' … 'off'", default: 'inherited', text: 'Height of the arrows, and how the pill travels.' },
        { name: 'children', type: 'ReactNode', required: true, text: 'The slides. In a row each one brings its own width.' },
      ],
    },
  ],
  keys: [
    ['Tab', 'Goes to the slides, then to the arrows.'],
    ['Arrow left, Arrow right', 'Turn the slides.'],
    ['Home, End', 'Go to the first or the last slide.'],
  ],
  pillars: [
    'Motion: the slides move by the scroll of the browser, so a finger and a trackpad feel native; with motion off they jump.',
    'Sliding: the dark pill stretches between the dots; the one behind the thumbnails is the same engine.',
    'Shape: arrows next to a heading are tiles of a button group; a small picture is concentric with its pill.',
    'State: the neighbours of the middle slide fade and shrink, nothing else changes.',
  ],
}

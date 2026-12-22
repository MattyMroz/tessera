import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'picture',
  title: 'Picture',
  group: 'Display',
  summary: 'A picture that keeps its place from the first moment, so nothing jumps when it comes. Its corners follow the card around it.',
  use: ['A photo, a cover or a page in a card, a list or a text.', 'Any picture that comes from the network and may be late or missing.'],
  avoid: ['The face of a person. Use Avatar.', 'A small picture at the start of a row. Use the media of Item.', 'A sign that means an action. Use an icon in a Button.'],
  variants: [
    {
      id: 'A',
      demo: 'Inside',
      title: 'Inside the card',
      good: ['The corner is counted from the corner of the card, so both arcs run side by side.', 'Works anywhere in the card, also between two paragraphs.'],
      bad: ['The frame of the card takes a little room from the picture.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Edge',
      title: 'Edge to edge',
      good: ['The picture is as big as the card allows.', 'Takes the corners of the card on the side where it stands.'],
      bad: ['Works only in a card, and best as its first part.'],
    },
    {
      id: 'C',
      demo: 'Caption',
      title: 'With a caption',
      good: ['The words stay with their picture, also for a screen reader.'],
      bad: ['One more line of small text on the page.'],
    },
  ],
  examples: [
    { demo: 'Waiting', title: 'Late or missing', text: 'Without an address the place waits and breathes. When the picture comes, it fades in. When it cannot be shown, a crossed picture says so.' },
    { demo: 'Ratios', title: 'Ratios', text: 'The place is counted from the width, so it is ready before the picture is.' },
    { demo: 'Shelf', title: 'A shelf of covers', text: 'The title already says what is on the cover, so alt is empty and a screen reader goes on.' },
  ],
  parts: [
    {
      name: 'Picture',
      text: 'One picture. Takes every other prop of a native img, for example loading, width and height.',
      props: [
        { name: 'src', type: 'string | undefined', required: true, text: 'The address. undefined means that it is not known yet.' },
        { name: 'alt', type: 'string', required: true, text: 'What is in the picture. An empty text for a picture that says nothing new.' },
        { name: 'ratio', type: "'natural' | 'square' | 'photo' | 'wide' | 'page'", default: "'natural'", text: 'The shape of the place: 1:1, 3:2, 16:9, 2:3, or the shape of the picture itself.' },
        { name: 'fit', type: "'cover' | 'contain'", default: "'cover'", text: 'Fills the place and cuts what does not fit, or shows the whole picture.' },
        { name: 'edge', type: 'boolean', default: 'false', text: 'Goes to the edges of the card around it. Not together with a caption.' },
        { name: 'caption', type: 'ReactNode', text: 'A line under the picture, which also names it.' },
        { name: 'fallback', type: 'ReactNode', default: 'a crossed picture', text: 'What stands in the place when the picture cannot be shown.' },
      ],
    },
  ],
  keys: [],
  pillars: [
    'Shape: the corner is the corner of the card minus the distance to it, counted by the pillar.',
    'State: a thin line of the ink, 8 % in the light and 12 % in the dark, so a white picture does not melt into a white card.',
    'Size: the ratio is an output of the pillar, so the place is ready in the first frame.',
    'Motion: the picture fades in for 250 ms. Only opacity changes.',
  ],
}

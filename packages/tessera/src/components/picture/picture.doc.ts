import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Picture',
  group: 'Content',
  summary: 'A picture whose place is ready before the picture comes, with a caption and a quiet sign when it does not come.',
  inRow: false,
  parts: {
    Picture: {
      src: 'The address of the picture. Undefined means that the app does not know it yet, and the place waits.',
      alt: 'What the picture shows, for screen readers.',
      ratio: 'The width of the place divided by its height, for example 3 / 2. The place has it before the picture comes, so nothing moves.',
      fit: 'Whether the picture fills the place and loses its edges (cover), or stands in it whole (contain).',
      caption: 'A line under the picture.',
    },
  },
  examples: [
    { demo: 'Captioned', title: 'With a caption', text: 'The caption belongs to the picture for screen readers too.' },
    { demo: 'Together', title: 'Side by side', text: 'One ratio puts pictures of different shapes on one line.' },
    { demo: 'Loading', title: 'On the way', text: 'The place keeps its size and waits with the light of the skeleton. Then the picture comes in over it.' },
    { demo: 'Extremes', title: 'Edges', text: 'An address that is not known, a picture that cannot be loaded, and a picture that does not fit its place.' },
  ],
  keyboard: [],
  sources: [
    {
      title: 'Next.js, Image',
      url: 'https://nextjs.org/docs/app/api-reference/components/image',
      took: 'The shape of the place is known before the picture, so the page does not jump.',
    },
    { title: 'Mantine, Image', url: 'https://mantine.dev/core/image/', took: 'Filling the place or standing in it whole.' },
    {
      title: 'Emil Kowalski, the size of a skeleton',
      url: 'https://x.com/emilkowalski/status/2128144147479708045',
      took: 'What waits has the exact size of what will stand there.',
    },
  ],
}

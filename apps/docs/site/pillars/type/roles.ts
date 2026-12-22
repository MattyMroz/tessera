export const ROLES = [
  { variant: 'hero', title: 'Hero', sample: 'Read tonight' },
  { variant: 'display', title: 'Display', sample: 'A library that waits for you' },
  { variant: 'screen-title', title: 'Screen title', sample: 'New this week' },
  { variant: 'title', title: 'Title', sample: 'Winter light, chapter 12' },
  { variant: 'lead', title: 'Lead', sample: 'Every page is cleaned and translated before your tea is ready.' },
  { variant: undefined, title: 'Text', sample: 'The harbour froze before the last boat was in.' },
  { variant: 'label', title: 'Label', sample: 'Turn pages by itself' },
  { variant: 'description', title: 'Description', sample: '24 pages, translated on Monday' },
  { variant: 'kbd', title: 'Keys', sample: 'Ctrl + K' },
] as const

export type Role = (typeof ROLES)[number]

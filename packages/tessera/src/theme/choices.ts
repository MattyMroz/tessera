export const CHOICES = {
  mode: ['light', 'dark'],
  accent: [
    'ink',
    'red',
    'orange',
    'amber',
    'yellow',
    'lime',
    'green',
    'emerald',
    'teal',
    'cyan',
    'sky',
    'blue',
    'indigo',
    'violet',
    'purple',
    'fuchsia',
    'pink',
    'rose',
    'slate',
    'zinc',
  ],
  corners: ['full', 'lg', 'md', 'sm', 'none'],
  size: ['sm', 'md', 'lg', 'xl'],
  motion: ['on', 'off'],
  platform: ['app', 'site'],
} as const

type Values = typeof CHOICES

export type ChoiceAxis = keyof Values

export type AccentName = Values['accent'][number]

export type OwnAccent = `#${string}` | `${string}(${string})`

export type Choices = {
  readonly mode?: Values['mode'][number] | undefined
  readonly accent?: AccentName | OwnAccent | undefined
  readonly corners?: Values['corners'][number] | undefined
  readonly size?: Values['size'][number] | undefined
  readonly motion?: Values['motion'][number] | undefined
  readonly platform?: Values['platform'][number] | undefined
}

export const THEME = {
  choices: CHOICES,
  defaults: { accent: 'ink', corners: 'full', size: 'md', motion: 'on', platform: 'app' },
  darkScreen: '(prefers-color-scheme: dark)',
  storageKey: 'tessera',
  changeEvent: 'tessera-theme',
  holdAttribute: 'data-motion-hold',
  ownAccent: '--ts-axis-accent',
} as const

export type ThemeSettings = typeof THEME

export const MODES = ['light', 'dark'] as const

export const SIZES = ['sm', 'md', 'lg', 'xl'] as const

export const CHOICES = {
  mode: [...MODES, 'system'],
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
  size: SIZES,
  motion: ['on', 'off'],
  platform: ['app', 'site'],
} as const

type Values = typeof CHOICES

export type Mode = (typeof MODES)[number]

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

export type FullChoices = { readonly [Axis in ChoiceAxis]: Exclude<Choices[Axis], undefined> }

export const THEME = {
  choices: CHOICES,
  defaults: { mode: 'system', accent: 'ink', corners: 'full', size: 'md', motion: 'on', platform: 'app' },
  darkScreen: '(prefers-color-scheme: dark)',
  storageKey: 'tessera',
  scriptAttribute: 'data-tessera',
  holdAttribute: 'data-motion-hold',
  ownAccent: { name: 'custom', variable: '--ts-axis-accent' },
} as const

export type ThemeSettings = typeof THEME

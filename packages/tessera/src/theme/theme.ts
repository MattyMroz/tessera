import { INPUT_CONFIG, navigates, trackInputModality } from '../behavior/input-modality'

// ── Constants ─────────────────────────────────────────────────────────────────

const AXES = {
  mode: ['light', 'dark', 'system'],
  accent: [
    'contrast', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan',
    'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'zinc', 'custom',
  ],
  neutral: ['k1', 'k2', 'k3', 'k4'],
  corners: ['none', 'sm', 'md', 'lg', 'full'],
  curve: ['round', 'squircle'],
  density: ['compact', 'snug', 'default', 'relaxed', 'spacious'],
  size: ['xs', 'sm', 'md', 'lg', 'xl'],
  motion: ['on', 'off'],
  sliding: ['stretch', 'glide', 'bounce', 'off'],
  neon: ['off', 'mini', 'full'],
  material: ['solid', 'translucent'],
  platform: ['desktop', 'web'],
  typeset: ['inter'],
} as const

const SUBTREE_AXES = ['size', 'density', 'corners', 'curve', 'motion', 'sliding'] as const satisfies readonly Axis[]

const DEFAULT_CHOICES: Choices = {
  mode: 'system',
  accent: 'contrast',
  neutral: 'k2',
  corners: 'full',
  curve: 'squircle',
  density: 'compact',
  size: 'lg',
  motion: 'on',
  sliding: 'stretch',
  neon: 'off',
  material: 'solid',
  platform: 'desktop',
  typeset: 'inter',
}

export const THEME_CONFIG = {
  axes: AXES,
  subtreeAxes: SUBTREE_AXES,
  defaults: DEFAULT_CHOICES,
  storageKey: 'ts-appearance',
  storageVersion: 1,
  changeEvent: 'ts-theme-change',
  holdAttribute: 'data-motion-hold',
  darkQuery: '(prefers-color-scheme: dark)',
  customAccent: 'custom',
  accentInput: '--ts-in-color-accent',
} as const

// ── Types ─────────────────────────────────────────────────────────────────────

export type Axis = keyof typeof AXES

type AxisValues = { -readonly [A in Axis]: (typeof AXES)[A][number] }

export type NamedAccent = Exclude<AxisValues['accent'], 'custom'>

export type AccentColor = `#${string}` | `${string}(${string})`

export type Choices = Omit<AxisValues, 'accent'> & { accent: AxisValues['accent'] | AccentColor }

export type Theme = Partial<Choices>

export type ThemeRoot = Pick<Element, 'getAttribute' | 'setAttribute' | 'removeAttribute'> & {
  readonly style: Pick<CSSStyleDeclaration, 'colorScheme' | 'setProperty' | 'removeProperty'>
}

export type StorageScope = { readonly localStorage: Pick<Storage, 'getItem' | 'setItem'> }

type ThemeConfig = typeof THEME_CONFIG

// ── Choices ───────────────────────────────────────────────────────────────────

export function isAccentColor(value: string): value is AccentColor {
  return CSS.supports('color', `oklch(from ${value} l c h)`)
}

export function resolveChoices(theme: Theme, saved: Theme, config: ThemeConfig = THEME_CONFIG): Choices {
  return { ...config.defaults, ...theme, ...saved }
}

export function readSaved(scope: StorageScope, config: ThemeConfig = THEME_CONFIG, isColor: typeof isAccentColor = isAccentColor): Theme | undefined {
  let raw: string | null
  try {
    raw = scope.localStorage.getItem(config.storageKey)
  } catch {
    return undefined
  }
  let record: unknown
  try {
    record = JSON.parse(raw ?? 'null')
  } catch {
    return {}
  }
  if (typeof record !== 'object' || record === null || !('version' in record) || !('choices' in record)) return {}
  const choices = record.choices
  if (record.version !== config.storageVersion || typeof choices !== 'object' || choices === null) return {}
  const valid: Record<string, string> = {}
  for (const [axis, values] of Object.entries(config.axes)) {
    const value: unknown = Object.hasOwn(choices, axis) ? Reflect.get(choices, axis) : undefined
    if (typeof value !== 'string') continue
    if (values.some((option) => option === value) || (axis === 'accent' && isColor(value))) valid[axis] = value
  }
  return valid as Theme
}

export function writeSaved(scope: StorageScope, saved: Theme): void {
  try {
    scope.localStorage.setItem(THEME_CONFIG.storageKey, JSON.stringify({ version: THEME_CONFIG.storageVersion, choices: saved }))
  } catch {
    return
  }
}

export function applyChoices(root: ThemeRoot, choices: Choices, prefersDark: boolean, config: ThemeConfig = THEME_CONFIG): void {
  const mode = choices.mode === 'system' ? (prefersDark ? 'dark' : 'light') : choices.mode
  const named = config.axes.accent.some((accent) => accent === choices.accent)
  const accent = named ? choices.accent : config.customAccent
  const generation = String(Number(root.getAttribute(config.holdAttribute)) + 1)
  root.setAttribute(config.holdAttribute, generation)
  for (const [axis, value] of Object.entries({ ...choices, mode, accent })) root.setAttribute(`data-${axis}`, value)
  if (named) root.style.removeProperty(config.accentInput)
  else root.style.setProperty(config.accentInput, choices.accent)
  root.style.colorScheme = mode
  window.requestAnimationFrame(() =>
    window.requestAnimationFrame(() => {
      if (root.getAttribute(config.holdAttribute) === generation) root.removeAttribute(config.holdAttribute)
    }),
  )
  window.dispatchEvent(new Event(config.changeEvent))
}

// ── First frame ───────────────────────────────────────────────────────────────

function bootTheme(
  theme: Theme,
  config: ThemeConfig,
  input: typeof INPUT_CONFIG,
  read: typeof readSaved,
  isColor: typeof isAccentColor,
  resolve: typeof resolveChoices,
  apply: typeof applyChoices,
  track: typeof trackInputModality,
  isNavigation: typeof navigates,
): void {
  const media = window.matchMedia(config.darkQuery)
  const current = (): Choices => resolve(theme, read(window, config, isColor) ?? {}, config)
  apply(document.documentElement, current(), media.matches, config)
  media.addEventListener('change', () => {
    const choices = current()
    if (choices.mode === 'system') apply(document.documentElement, choices, media.matches, config)
  })
  track(document, input, isNavigation)
}

export function themeScript(theme: Theme): string {
  const data = JSON.stringify([theme, THEME_CONFIG, INPUT_CONFIG]).slice(1, -1).replaceAll('<', '\\u003c')
  const helpers = [readSaved, isAccentColor, resolveChoices, applyChoices, trackInputModality, navigates].map(String).join(',')
  return `(${String(bootTheme)})(${data},${helpers});`
}

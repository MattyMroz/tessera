import type { Choices, FullChoices, Mode, ThemeSettings } from './choices'

export type Theme = { readonly choices: FullChoices; readonly mode: Mode }

export function parseChoices(read: () => string | null | undefined): Choices {
  try {
    const found: unknown = JSON.parse(read() ?? '{}')
    return typeof found === 'object' && found !== null ? found : {}
  } catch {
    return {}
  }
}

export function settleTheme(wishes: readonly Choices[], isDark: boolean, { choices: known, defaults }: ThemeSettings): Theme {
  const granted = wishes.flatMap((wish) =>
    Object.entries(wish).filter(
      ([axis, value]) =>
        value !== undefined &&
        (Object.entries(known).some(([name, values]) => name === axis && values.some((one) => one === value)) ||
          (axis === 'accent' && (typeof CSS === 'undefined' || CSS.supports('color', value)))),
    ),
  )
  const choices: FullChoices = Object.assign({}, defaults, Object.fromEntries(granted))
  if (choices.mode !== 'system') return { choices, mode: choices.mode }
  return { choices, mode: isDark ? 'dark' : 'light' }
}

export function paintTheme(root: HTMLElement, { choices, mode }: Theme, { choices: known, ownAccent }: ThemeSettings): boolean {
  const isNamed = known.accent.some((name) => name === choices.accent)
  const own = isNamed ? '' : choices.accent
  const news = Object.entries(Object.assign({}, choices, { mode, accent: isNamed ? choices.accent : ownAccent.name }))
    .map(([axis, value]) => ({ attribute: `data-${axis}`, value }))
    .filter(({ attribute, value }) => root.getAttribute(attribute) !== value)
  const isNew = news.length > 0 || root.style.getPropertyValue(ownAccent.variable) !== own
  for (const { attribute, value } of news) root.setAttribute(attribute, value)
  root.style.setProperty(ownAccent.variable, own)
  return isNew
}

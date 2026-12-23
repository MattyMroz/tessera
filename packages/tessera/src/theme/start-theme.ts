import { THEME, type Choices, type ThemeSettings } from './choices'

type Paint = typeof paintChoices

type Read = typeof readSaved

export function readSaved(storageKey: string): Choices {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '{}')
    return typeof saved === 'object' && saved !== null ? saved : {}
  } catch {
    return {}
  }
}

export function paintChoices(root: HTMLElement, chosen: Choices, settings: ThemeSettings): void {
  const screen = matchMedia(settings.darkScreen).matches ? 'dark' : 'light'
  for (const [axis, known] of Object.entries(settings.choices)) {
    const wanted: unknown = Reflect.get(chosen, axis)
    const fallback: unknown = axis === 'mode' ? screen : Reflect.get(settings.defaults, axis)
    const isOwn = axis === 'accent' && typeof wanted === 'string' && !known.some((value) => value === wanted) && CSS.supports('color', wanted)
    const value = isOwn ? 'custom' : known.some((one) => one === wanted) ? wanted : fallback
    root.setAttribute(`data-${axis}`, String(value))
    if (axis !== 'accent') continue
    if (isOwn) root.style.setProperty(settings.ownAccent, wanted)
    else root.style.removeProperty(settings.ownAccent)
  }
}

export function startTheme(initial: Choices, settings: ThemeSettings, paint: Paint, read: Read): void {
  const root = document.documentElement
  let saved = read(settings.storageKey)
  let turn = 0
  const repaint = (): void => {
    turn += 1
    const mine = turn
    root.setAttribute(settings.holdAttribute, '')
    paint(root, { ...initial, ...saved }, settings)
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (mine === turn) root.removeAttribute(settings.holdAttribute)
      }),
    )
  }
  repaint()
  matchMedia(settings.darkScreen).addEventListener('change', repaint)
  addEventListener('storage', () => {
    saved = read(settings.storageKey)
    repaint()
  })
  addEventListener(settings.changeEvent, (event) => {
    const chosen: unknown = event instanceof CustomEvent ? event.detail : undefined
    if (typeof chosen === 'object' && chosen !== null) saved = chosen
    repaint()
  })
}

export function writeThemeScript(initial: Choices): string {
  const data = [initial, THEME].map((one) => JSON.stringify(one).replaceAll('<', '\\u003c'))
  return `(${String(startTheme)})(${[...data, String(paintChoices), String(readSaved)].join(',')})`
}

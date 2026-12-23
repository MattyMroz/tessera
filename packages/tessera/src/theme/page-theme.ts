import { THEME, type Choices } from './choices'
import { paintTheme, parseChoices, settleTheme } from './settle-theme'

export type ThemeFacts = { readonly script: Choices; readonly saved: Choices; readonly isDark: boolean }

const apps = new Set<Choices>()
const watchers = new Set<() => void>()

let facts: ThemeFacts | undefined
let turn = 0

export function giveChoices(app: Choices): () => void {
  apps.add(app)
  repaint()
  return () => apps.delete(app)
}

export function followBrowser(): () => void {
  const listening = new AbortController()
  const { signal } = listening
  const screen = matchMedia(THEME.darkScreen)
  const reread = ({ key }: StorageEvent): void => {
    if (key === THEME.storageKey || key === null) learn({ saved: readSaved() })
  }
  repaint()
  screen.addEventListener('change', () => learn({ isDark: screen.matches }), { signal })
  addEventListener('storage', reread, { signal })
  return () => {
    listening.abort()
    facts = undefined
  }
}

export function choose(change: Choices): void {
  const saved = { ...readFacts().saved, ...change }
  try {
    localStorage.setItem(THEME.storageKey, JSON.stringify(saved))
  } finally {
    learn({ saved })
  }
}

export function readFacts(): ThemeFacts {
  facts ??= { script: readScript(), saved: readSaved(), isDark: matchMedia(THEME.darkScreen).matches }
  return facts
}

export function watchFacts(notify: () => void): () => void {
  watchers.add(notify)
  return () => watchers.delete(notify)
}

function learn(news: Partial<ThemeFacts>): void {
  facts = { ...readFacts(), ...news }
  repaint()
  for (const notify of watchers) notify()
}

function repaint(): void {
  const { script, saved, isDark } = readFacts()
  const root = document.documentElement
  if (paintTheme(root, settleTheme([script, ...apps, saved], isDark, THEME), THEME)) holdMotion(root)
}

function holdMotion(root: HTMLElement): void {
  turn += 1
  const mine = turn
  root.setAttribute(THEME.holdAttribute, '')
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (mine === turn) root.removeAttribute(THEME.holdAttribute)
    }),
  )
}

function readSaved(): Choices {
  return parseChoices(() => localStorage.getItem(THEME.storageKey))
}

function readScript(): Choices {
  return parseChoices(() => document.querySelector(`script[${THEME.scriptAttribute}]`)?.getAttribute(THEME.scriptAttribute))
}

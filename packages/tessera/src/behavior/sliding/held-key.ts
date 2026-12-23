import { sharePageWatch } from '../page-watch'

const MODIFIERS: ReadonlySet<string> = new Set(['Shift', 'Control', 'Alt', 'AltGraph', 'Meta'])

const pagesWithHeldKey = new WeakSet<Document>()

export const watchHeldKey = sharePageWatch((page: Document) => {
  const listening = new AbortController()
  const { signal } = listening
  const forget = (): void => void pagesWithHeldKey.delete(page)
  const press = ({ key, repeat }: KeyboardEvent): void => {
    if (MODIFIERS.has(key)) return
    if (repeat) pagesWithHeldKey.add(page)
    else forget()
  }
  page.addEventListener('keydown', press, { capture: true, signal })
  page.addEventListener('keyup', forget, { capture: true, signal })
  page.defaultView?.addEventListener('blur', forget, { signal })
  return () => {
    listening.abort()
    forget()
  }
})

export function isKeyHeld(page: Document): boolean {
  return pagesWithHeldKey.has(page)
}

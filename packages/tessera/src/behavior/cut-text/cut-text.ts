import { createPageList, sharePageWatch } from '../page-watch'
import { swallowClick } from '../swallow-click'
import { findCutText, type CutText } from './find-cut-text'

export type CutTextReader = {
  readonly wait: () => number
  readonly slop: () => number
  readonly onCut: (cut: CutText | undefined) => void
}

const HELD = '[data-held]'

const readers = createPageList<CutTextReader>()

const watchPointers = sharePageWatch<Document>((page) => {
  const listening = new AbortController()
  const everywhere = { capture: true, signal: listening.signal }
  let over: Element | undefined
  let shown: Element | undefined
  let dropTouch = (): void => undefined

  const show = (cut: CutText | undefined): void => {
    if (cut?.element === shown) return
    shown = cut?.element
    readers.list(page).at(-1)?.onCut(cut)
  }
  const point = (cut: CutText | undefined): void => {
    if (cut?.element === over) return
    over = cut?.element
    show(cut)
  }
  const hover = ({ pointerType, buttons, target }: PointerEvent): void => {
    if (pointerType !== 'touch' && buttons === 0) point(findCutText(target))
  }
  const leave = ({ pointerType, relatedTarget }: PointerEvent): void => {
    if (pointerType !== 'touch' && !relatedTarget) point(undefined)
  }
  const press = (event: PointerEvent): void => {
    const reader = readers.list(page).at(-1)
    dropTouch()
    show(undefined)
    if (event.pointerType === 'touch' && reader) dropTouch = holdTouch(event, reader, show)
  }

  page.addEventListener('pointerover', hover, everywhere)
  page.addEventListener('pointerout', leave, everywhere)
  page.addEventListener('pointerdown', press, everywhere)
  return () => {
    dropTouch()
    listening.abort()
  }
})

export function followCutText(page: Document, reader: CutTextReader): () => void {
  const forget = readers.add(page, reader)
  const stopWatch = watchPointers(page)
  return () => {
    forget()
    stopWatch()
  }
}

function holdTouch(press: PointerEvent, { wait, slop }: CutTextReader, show: (cut: CutText | undefined) => void): () => void {
  const target = press.target instanceof Element ? press.target : undefined
  const page = target?.ownerDocument ?? document
  const listening = new AbortController()
  const everywhere = { capture: true, signal: listening.signal }
  const reach = slop()

  const read = (): void => {
    const cut = target?.closest(HELD) ? undefined : findCutText(target ?? null)
    if (!cut) return
    show(cut)
    swallowClick(page)
    page.addEventListener('contextmenu', (event) => event.preventDefault(), everywhere)
  }
  const timer = setTimeout(read, wait())
  const drop = (): void => {
    clearTimeout(timer)
    listening.abort()
  }
  const own = (act: (event: PointerEvent) => void) => (event: PointerEvent) => {
    if (event.pointerId === press.pointerId) act(event)
  }
  const giveUp = (): void => {
    drop()
    show(undefined)
  }
  const move = ({ clientX, clientY }: PointerEvent): void => {
    if (Math.hypot(clientX - press.clientX, clientY - press.clientY) > reach) giveUp()
  }

  page.addEventListener('pointermove', own(move), everywhere)
  page.addEventListener('pointerup', own(drop), everywhere)
  page.addEventListener('pointercancel', own(giveUp), everywhere)
  return drop
}

import { writeInstance } from '../../parts/instance'

// ── Constants ─────────────────────────────────────────────────────────────────

const LINK = "[data-recipe='link']"
const TEXT = "[data-slot='label']"
const DRAWN = 'data-drawn'

// ── Types ─────────────────────────────────────────────────────────────────────

type Box = Pick<DOMRect, 'left' | 'top' | 'width'>

export type Row = { readonly x: number; readonly y: number; readonly width: number }

// ── Rows ──────────────────────────────────────────────────────────────────────

export function rowsOf(boxes: readonly Box[], from: number): Row[] {
  const rows = boxes.filter(({ width }) => width > 0)
  const last = rows.at(-1)?.top ?? 0
  return rows.map(({ left, top, width }) => ({ x: left - from, y: top - last, width }))
}

function linesFor(count: number, host: HTMLElement): HTMLElement[] {
  while (host.childElementCount > count) host.lastElementChild?.remove()
  while (host.childElementCount < count) {
    const line = host.ownerDocument.createElement('span')
    line.setAttribute('data-slot', 'line')
    host.append(line)
  }
  return Array.from(host.querySelectorAll<HTMLElement>(':scope > span'))
}

// ── Drawing ───────────────────────────────────────────────────────────────────

export function drawLines(host: HTMLElement | null): (() => void) | undefined {
  const link = host?.closest<HTMLElement>(LINK)
  const text = link?.querySelector(TEXT)
  if (!host || !link || !text) return undefined
  const view = host.ownerDocument.defaultView
  let over = false
  let focused = false

  const place = (): void => {
    const rows = rowsOf(Array.from(text.getClientRects()), host.getBoundingClientRect().left)
    linesFor(rows.length, host).forEach((line, index) => {
      const row = rows[index]
      if (row) writeInstance(line, { '--ts-i-tip-x': `${row.x}px`, '--ts-i-tip-y': `${row.y}px`, '--ts-i-inline-size': `${row.width}px` })
    })
  }
  const update = (): void => {
    const wanted = over || focused
    if (wanted === host.hasAttribute(DRAWN)) return
    if (!wanted) {
      host.removeAttribute(DRAWN)
      view?.removeEventListener('resize', place)
      return
    }
    place()
    for (const line of host.children) void getComputedStyle(line, '::before').scale
    host.setAttribute(DRAWN, '')
    view?.addEventListener('resize', place)
  }

  const enter = (event: PointerEvent): void => {
    over = event.pointerType !== 'touch'
    update()
  }
  const leave = (): void => {
    over = false
    update()
  }
  const focus = (): void => {
    focused = link.matches(':focus-visible')
    update()
  }
  const blur = (): void => {
    focused = false
    update()
  }

  link.addEventListener('pointerenter', enter)
  link.addEventListener('pointerleave', leave)
  link.addEventListener('focus', focus)
  link.addEventListener('blur', blur)
  return () => {
    view?.removeEventListener('resize', place)
    link.removeEventListener('pointerenter', enter)
    link.removeEventListener('pointerleave', leave)
    link.removeEventListener('focus', focus)
    link.removeEventListener('blur', blur)
  }
}

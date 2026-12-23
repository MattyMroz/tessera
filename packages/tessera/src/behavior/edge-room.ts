import { useImperativeHandle, useLayoutEffect, useRef, type Ref } from 'react'
import { createPageList, sharePageWatch } from './page-watch'
import { readPillar } from './pillar'
import { findScroller } from './scroll-away'

const EDGE_KINDS = ['bar', 'float', 'corner', 'stack'] as const

export type EdgeKind = (typeof EDGE_KINDS)[number]

export type Taken = { readonly from: number; readonly to: number; readonly start: number; readonly end: number }

type EdgeSide = 'top' | 'bottom'
type Port = { readonly top: number; readonly bottom: number }
type Stander = { readonly layer: HTMLElement; readonly kind: EdgeKind; readonly side: EdgeSide }

const ROOM = '--ts-axis-side'
const LAYER = "[data-block='layer']"
const THING = ':scope > [data-part="content"]:not([data-ending-style])'
const LEAVING = 'data-ending-style'
const CLIPS = /auto|scroll|hidden/

const standers = createPageList<Stander>()

const watchScrolls = sharePageWatch((page: Document) => {
  const listening = new AbortController()
  page.addEventListener('scroll', () => settle(page), { capture: true, passive: true, signal: listening.signal })
  return () => listening.abort()
})

export function findRoom(self: Taken, others: readonly Taken[], near: number): number {
  const needs = self.to - self.from + 2 * near
  return others
    .filter(({ start, end }) => start < self.end && end > self.start)
    .toSorted((one, other) => one.from - other.from)
    .reduce((room, { from, to }) => (from < room + needs ? Math.max(room, to) : room), 0)
}

export function useEdgeRoom(ref: Ref<HTMLDivElement> | undefined, kind: EdgeKind | undefined, side: string | undefined): Ref<HTMLDivElement> | undefined {
  const own = useRef<HTMLDivElement>(null)
  useImperativeHandle<HTMLDivElement | null, HTMLDivElement | null>(kind && ref, () => own.current, [])
  useLayoutEffect(() => {
    const layer = own.current
    return layer && kind && (side === 'top' || side === 'bottom') ? standAtEdge({ layer, kind, side }) : undefined
  }, [kind, side])
  return kind ? own : ref
}

function standAtEdge(stander: Stander): () => void {
  const { layer, kind } = stander
  const page = layer.ownerDocument
  const listening = new AbortController()
  const sizes = new ResizeObserver(() => settle(page))
  const follow = (): void => {
    sizes.disconnect()
    for (const thing of [layer, ...layer.children]) sizes.observe(thing, { box: 'border-box' })
    settle(page)
    if (kind === 'bar' || kind === 'float') uncover(stander, page.activeElement)
  }
  const changes = new MutationObserver(follow)
  const leave = standers.add(page, stander)
  const forgetScrolls = watchScrolls(page)
  changes.observe(layer, { childList: true, subtree: true, attributeFilter: [LEAVING] })
  page.addEventListener('focusin', ({ target }) => requestAnimationFrame(() => uncover(stander, target)), { signal: listening.signal })
  follow()
  return () => {
    listening.abort()
    changes.disconnect()
    sizes.disconnect()
    forgetScrolls()
    leave()
    settle(page)
  }
}

function settle(page: Document): void {
  const all = standers.list(page).filter(({ layer }) => layer.isConnected)
  for (const [rank, kind] of EDGE_KINDS.entries()) {
    if (kind === 'bar') continue
    for (const stander of all.filter((one) => one.kind === kind)) {
      makeRoom(
        stander,
        all.filter((other) => other.side === stander.side && EDGE_KINDS.indexOf(other.kind) < rank),
      )
    }
  }
}

function makeRoom(stander: Stander, others: readonly Stander[]): void {
  const { layer, side } = stander
  const thing = findThing(stander)
  if (!thing) return
  const port = findPort(stander)
  const taken = others.flatMap((other) => findThing(other) ?? []).map((other) => measure(other, side, port))
  const room = `${findRoom(measure(thing, side, port), taken, readPillar(layer, '--ts-fit-near'))}px`
  if (layer.style.getPropertyValue(ROOM) !== room) layer.style.setProperty(ROOM, room)
}

function uncover(stander: Stander, focused: EventTarget | null): void {
  const { layer } = stander
  const cover = findThing(stander)?.getBoundingClientRect()
  if (!cover || !(focused instanceof HTMLElement) || !focused.matches(':focus-visible')) return
  const seen = focused.closest('label') ?? focused
  const { top, right, bottom, left } = seen.getBoundingClientRect()
  const rest = Math.max(0, bottom - top - cover.height) / 2
  const isUnder = focused.closest(LAYER) === (layer.parentElement?.closest(LAYER) ?? null)
  const isCovered = left < cover.right && right > cover.left && top + rest < cover.bottom && bottom - rest > cover.top
  if (isUnder && isCovered) seen.scrollIntoView({ block: 'center' })
}

function findThing({ layer, kind }: Stander): Element | null {
  if (layer.hasAttribute(LEAVING)) return null
  return kind === 'bar' ? layer : layer.querySelector(THING)
}

function findPort({ layer, kind }: Stander): Port {
  const around = kind === 'float' ? findScroller(layer, CLIPS) : undefined
  return around?.getBoundingClientRect() ?? { top: 0, bottom: layer.ownerDocument.documentElement.clientHeight }
}

function measure(thing: Element, side: EdgeSide, port: Port): Taken {
  const { top, bottom, left, right } = thing.getBoundingClientRect()
  const [from, to] = side === 'top' ? [top - port.top, bottom - port.top] : [port.bottom - bottom, port.bottom - top]
  return { from, to, start: left, end: right }
}

import { leavesOf, type LeavesLayout } from './leaves-layout'

// ── Constants ─────────────────────────────────────────────────────────────────

export const LEAF = ":scope > [data-component='context-menu'] > [data-leaf]"
export const PANE = ":scope > [data-slot='pane']"
export const HANDLE = ":scope > [data-slot='handle']"
export const TAB = '[data-tab]'

const CHOSEN = "[data-tab][aria-selected='true'], [data-tab][data-active]"
const TABBABLE =
  ':is(a[href], button, input, select, textarea, summary, iframe, [tabindex], [contenteditable]):not(:disabled, [tabindex="-1"], [aria-hidden="true"], [inert], [inert] *)'

// ── Types ─────────────────────────────────────────────────────────────────────

type Region = { readonly leaf: string; readonly element: HTMLElement }

// ── Regions ───────────────────────────────────────────────────────────────────

export function isShown(element: Element): boolean {
  return element.checkVisibility({ visibilityProperty: true, contentVisibilityAuto: true })
}

function stopsIn(region: HTMLElement): readonly HTMLElement[] {
  const stops = [region, ...region.querySelectorAll<HTMLElement>(TABBABLE)]
  return stops.filter((stop) => stop.matches(TABBABLE) && isShown(stop))
}

export function regionsIn(root: HTMLElement, { root: tree }: LeavesLayout): readonly Region[] {
  const leaves = [...root.querySelectorAll<HTMLElement>(LEAF)].filter(isShown)
  const panes = [...root.querySelectorAll<HTMLElement>(PANE)].filter(isShown)
  return leavesOf(tree).flatMap(({ id, active }) => [
    ...leaves.filter((leaf) => leaf.dataset.leaf === id).map((element) => ({ leaf: id, element })),
    ...panes.filter((pane) => pane.dataset.pane === active).map((element) => ({ leaf: id, element })),
  ])
}

export function tabIn(root: HTMLElement, pane: string): HTMLElement | undefined {
  return [...root.querySelectorAll<HTMLElement>(LEAF)]
    .flatMap((leaf) => [...leaf.querySelectorAll<HTMLElement>(TAB)])
    .find((tab) => tab.dataset.tab === pane && isShown(tab))
}

export function targetOf(root: HTMLElement, pane: string): HTMLElement | undefined {
  return tabIn(root, pane) ?? [...root.querySelectorAll<HTMLElement>(PANE)].find((element) => element.dataset.pane === pane)
}

// ── Moves ─────────────────────────────────────────────────────────────────────

export function enterLeaf(root: HTMLElement, layout: LeavesLayout, leaf: string): void {
  const own = regionsIn(root, layout).flatMap((region) => (region.leaf === leaf ? [region.element] : []))
  const chosen = own.map((element) => element.querySelector<HTMLElement>(CHOSEN)).find((tab) => tab !== null)
  const target = chosen ?? own.at(-1)
  target?.focus({ preventScroll: true })
}

export function cycleLeaves(root: HTMLElement, layout: LeavesLayout, event: KeyboardEvent): void {
  const regions = regionsIn(root, layout)
  const leaves = [...new Set(regions.map(({ leaf }) => leaf))]
  const now = regions.find(({ element }) => element.contains(root.ownerDocument.activeElement))?.leaf
  const from = now === undefined ? (event.shiftKey ? 0 : -1) : leaves.indexOf(now)
  const next = leaves[(from + (event.shiftKey ? -1 : 1) + leaves.length) % leaves.length]
  if (next === undefined) return
  event.preventDefault()
  enterLeaf(root, layout, next)
}

export function stepRegions(root: HTMLElement, layout: LeavesLayout, event: KeyboardEvent): void {
  const { activeElement } = root.ownerDocument
  const elements = [...regionsIn(root, layout).map(({ element }) => element), ...root.querySelectorAll<HTMLElement>(HANDLE)]
  const at = elements.findIndex((element) => element.contains(activeElement))
  const region = elements[at]
  const stops = region ? stopsIn(region) : []
  if (!region || activeElement !== (event.shiftKey ? stops[0] : stops.at(-1))) return
  const rest = event.shiftKey ? elements.slice(0, at).reverse() : elements.slice(at + 1)
  const next = rest.map((element) => stopsIn(element).at(event.shiftKey ? -1 : 0)).find((stop) => stop !== undefined)
  if (!next) return
  event.preventDefault()
  next.focus()
}

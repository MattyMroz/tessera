import { readMotion } from '../../sliding/motion'
import type { GivenFiles } from './dropzone-files'

// ── Types ─────────────────────────────────────────────────────────────────────

export type FileDrag = { readonly count: number; readonly types: readonly string[] }

export type FileWatch = {
  readonly over: (drag: FileDrag | null) => void
  readonly take: (given: GivenFiles) => void
}

export type ZoneWatch = FileWatch & { readonly page: boolean; readonly open: () => void }

type Place = HTMLElement | Document

// ── Drags ─────────────────────────────────────────────────────────────────────

const FILES = 'Files'
const FILE = 'file'
const ZONE = "[data-recipe='dropzone']"
const INTERACTIVE = 'button, a, input, label'

function carriesFiles(event: Event): event is DragEvent {
  return event instanceof DragEvent && event.dataTransfer?.types.includes(FILES) === true
}

function itemsOf({ dataTransfer }: DragEvent): DataTransferItem[] {
  return Array.from(dataTransfer?.items ?? []).filter(({ kind }) => kind === FILE)
}

function dragOf(event: DragEvent): FileDrag {
  const items = itemsOf(event)
  return { count: Math.max(1, items.length), types: items.map(({ type }) => type) }
}

function givenBy(event: DragEvent): GivenFiles {
  const isFolder = itemsOf(event).map((item) => item.webkitGetAsEntry()?.isDirectory)
  const all = Array.from(event.dataTransfer?.files ?? [])
  return { files: all.filter((_, index) => !isFolder[index]), folders: all.filter((_, index) => isFolder[index]) }
}

function watchDrops(place: Place, zone: HTMLElement, { over, take }: FileWatch, signal: AbortSignal): void {
  let entered: EventTarget | null = null
  let shown = false
  const show = (drag: FileDrag | null): void => {
    if (shown === (drag !== null)) return
    shown = drag !== null
    over(drag)
    if (shown) window.addEventListener('pointermove', () => show(null), { once: true, signal })
  }
  const inAnother = ({ target }: Event): boolean => target instanceof Element && (target.closest(ZONE) ?? zone) !== zone
  const listen = (type: 'dragenter' | 'dragover' | 'drop', act: (event: DragEvent) => void): void =>
    place.addEventListener(type, (event) => carriesFiles(event) && act(event), { signal })

  listen('dragenter', (event) => {
    event.preventDefault()
    entered = event.target
    show(inAnother(event) ? null : dragOf(event))
  })
  listen('dragover', (event) => {
    if (inAnother(event)) return
    event.preventDefault()
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy'
  })
  place.addEventListener('dragleave', ({ target }) => target === entered && show(null), { signal })
  listen('drop', (event) => {
    show(null)
    if (event.defaultPrevented || inAnother(event)) return
    event.preventDefault()
    take(givenBy(event))
  })
}

function refuseElsewhere(signal: AbortSignal): void {
  for (const type of ['dragover', 'drop'] as const) {
    window.addEventListener(
      type,
      (event) => {
        if (event.defaultPrevented || !carriesFiles(event)) return
        event.preventDefault()
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'none'
      },
      { signal },
    )
  }
}

function watchPastes(place: Place, take: FileWatch['take'], signal: AbortSignal): void {
  const paste = (event: Event): void => {
    const files = event instanceof ClipboardEvent ? Array.from(event.clipboardData?.files ?? []) : []
    if (files.length === 0 || event.defaultPrevented) return
    event.preventDefault()
    take({ files })
  }
  place.addEventListener('paste', paste, { signal })
}

export function driveZone(zone: HTMLElement, watch: ZoneWatch | null): () => void {
  const listeners = new AbortController()
  const { signal } = listeners
  if (watch) {
    const place = watch.page ? zone.ownerDocument : zone
    watchDrops(place, zone, watch, signal)
    watchPastes(place, watch.take, signal)
    zone.addEventListener('click', ({ target }) => target instanceof Element && !target.closest(INTERACTIVE) && watch.open(), { signal })
  }
  refuseElsewhere(signal)
  return () => listeners.abort()
}

export function driveCurtain(curtain: HTMLElement | null): void {
  curtain?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: readMotion(curtain).hoverOut })
}

// ── List ──────────────────────────────────────────────────────────────────────

const FILE_ROW = "[data-slot='file']"
const REMOVE = "[data-slot='remove']"
const BROWSE = `${ZONE} > [data-slot='browse']`
const RISE = '--ts-motion-appear-shift'
const STEPS = 5
const MOST_WAITING = 8
const MOST_MOVING = 24

export function driveList(list: HTMLElement | null): (() => void) | undefined {
  if (!list) return undefined
  const added = new MutationObserver((changes) => {
    const rows = changes.flatMap(({ addedNodes }) => Array.from(addedNodes)).filter((node): node is HTMLElement => node instanceof HTMLElement && node.matches(FILE_ROW))
    if (!rows[0]) return
    const { choice, hoverOut, ease } = readMotion(list)
    if (choice <= 0) return
    const rise = getComputedStyle(list).getPropertyValue(RISE)
    rows.slice(0, MOST_MOVING).forEach((row, index) =>
      row.animate([{ opacity: 0, translate: `0 ${rise}` }, { opacity: 1, translate: '0 0' }], {
        duration: choice,
        delay: (Math.min(index, MOST_WAITING) * hoverOut) / STEPS,
        easing: ease,
        fill: 'backwards',
      }),
    )
  })
  added.observe(list, { childList: true })
  return () => added.disconnect()
}

function nearestBrowse(element: Element | null): HTMLElement | null {
  return element && (element.querySelector<HTMLElement>(BROWSE) ?? nearestBrowse(element.parentElement))
}

export function focusNeighbour(button: HTMLElement): void {
  const row = button.closest(FILE_ROW)
  const next = row?.nextElementSibling ?? row?.previousElementSibling
  const target = next?.querySelector<HTMLElement>(REMOVE) ?? nearestBrowse(button)
  target?.focus()
}

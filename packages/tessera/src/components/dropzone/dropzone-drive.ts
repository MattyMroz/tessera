import { readMotion } from '../../sliding/motion'

// ── Types ─────────────────────────────────────────────────────────────────────

export type FileDrag = { readonly count: number; readonly types: readonly string[] }

export type FileWatch = {
  readonly over: (drag: FileDrag | null) => void
  readonly take: (files: readonly File[]) => void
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

function dragOf({ dataTransfer }: DragEvent): FileDrag {
  const items = Array.from(dataTransfer?.items ?? []).filter(({ kind }) => kind === FILE)
  return { count: Math.max(1, items.length), types: items.map(({ type }) => type) }
}

function watchDrops(place: Place, zone: HTMLElement, { over, take }: FileWatch, signal: AbortSignal): void {
  let depth = 0
  let shown = false
  const show = (drag: FileDrag | null): void => {
    if (shown === (drag !== null)) return
    shown = drag !== null
    over(drag)
  }
  const inAnother = ({ target }: Event): boolean => target instanceof Element && (target.closest(ZONE) ?? zone) !== zone
  const listen = (type: 'dragenter' | 'dragover' | 'dragleave' | 'drop', act: (event: DragEvent) => void): void =>
    place.addEventListener(type, (event) => carriesFiles(event) && act(event), { signal })

  listen('dragenter', (event) => {
    event.preventDefault()
    depth += 1
    show(inAnother(event) ? null : dragOf(event))
  })
  listen('dragover', (event) => {
    if (inAnother(event)) return
    event.preventDefault()
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy'
  })
  listen('dragleave', () => {
    depth = Math.max(0, depth - 1)
    if (depth === 0) show(null)
  })
  listen('drop', (event) => {
    depth = 0
    show(null)
    if (event.defaultPrevented || inAnother(event)) return
    event.preventDefault()
    take(Array.from(event.dataTransfer?.files ?? []))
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
    take(files)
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
const RISE = '--ts-motion-appear-shift'
const STEPS = 5
const MOST_WAITING = 8

export function driveList(list: HTMLElement | null): (() => void) | undefined {
  if (!list) return undefined
  const added = new MutationObserver((changes) => {
    const rows = changes.flatMap(({ addedNodes }) => Array.from(addedNodes)).filter((node): node is HTMLElement => node instanceof HTMLElement && node.matches(FILE_ROW))
    if (!rows[0]) return
    const { choice, hoverOut, ease } = readMotion(list)
    if (choice <= 0) return
    const rise = getComputedStyle(list).getPropertyValue(RISE)
    rows.forEach((row, index) =>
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

export function focusNeighbour(button: HTMLElement): void {
  const row = button.closest(FILE_ROW)
  const next = row?.nextElementSibling ?? row?.previousElementSibling
  next?.querySelector<HTMLElement>(REMOVE)?.focus()
}

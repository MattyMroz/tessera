// ── Types ─────────────────────────────────────────────────────────────────────

export type FileDrag = { readonly count: number; readonly types: readonly string[] }

export type FileWatch = {
  readonly over: (drag: FileDrag | null) => void
  readonly drop: (files: readonly File[]) => void
}

// ── Drags ─────────────────────────────────────────────────────────────────────

const FILES = 'Files'
const FILE = 'file'

function carriesFiles(event: Event): event is DragEvent {
  return event instanceof DragEvent && event.dataTransfer?.types.includes(FILES) === true
}

function dragOf({ dataTransfer }: DragEvent): FileDrag {
  const items = Array.from(dataTransfer?.items ?? []).filter(({ kind }) => kind === FILE)
  return { count: items.length, types: items.map(({ type }) => type) }
}

export function watchDrops(place: HTMLElement | Document, { over, drop }: FileWatch): () => void {
  const listeners = new AbortController()
  const { signal } = listeners
  let depth = 0

  const leave = (): void => {
    depth = 0
    over(null)
  }

  place.addEventListener(
    'dragenter',
    (event) => {
      if (!carriesFiles(event)) return
      event.preventDefault()
      depth += 1
      if (depth === 1) over(dragOf(event))
    },
    { signal },
  )
  place.addEventListener(
    'dragover',
    (event) => {
      if (!carriesFiles(event)) return
      event.preventDefault()
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy'
    },
    { signal },
  )
  place.addEventListener(
    'dragleave',
    (event) => {
      if (!carriesFiles(event)) return
      depth -= 1
      if (depth <= 0) leave()
    },
    { signal },
  )
  place.addEventListener(
    'drop',
    (event) => {
      if (!carriesFiles(event)) return
      event.preventDefault()
      event.stopPropagation()
      leave()
      drop(Array.from(event.dataTransfer?.files ?? []))
    },
    { signal },
  )
  return () => listeners.abort()
}

// ── Pastes ────────────────────────────────────────────────────────────────────

export function watchPastes(place: HTMLElement | Document, drop: FileWatch['drop']): () => void {
  const paste = (event: Event): void => {
    const files = event instanceof ClipboardEvent ? Array.from(event.clipboardData?.files ?? []) : []
    if (files.length === 0 || event.defaultPrevented) return
    event.preventDefault()
    drop(files)
  }
  place.addEventListener('paste', paste)
  return () => place.removeEventListener('paste', paste)
}

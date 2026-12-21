import { writeInstance } from '../../parts/instance'
import { heightAfterKey, linesIn, pulledHeight, readPull, startPull, type HeightLimits, type Pull } from './textarea-height'

// ── Constants ─────────────────────────────────────────────────────────────────

const PRIMARY_BUTTON = 0
const FIELD = "[data-slot='input']"
const RESIZED = 'data-resized'
const DRAGGING = 'data-dragging'
const FIT_KEYS: ReadonlySet<string> = new Set(['Enter', ' '])

// ── Types ─────────────────────────────────────────────────────────────────────

type Size = { readonly height: number; readonly limits: HeightLimits }

type Grip = {
  readonly pointer: number
  readonly offset: number
  readonly limits: HeightLimits
  pull: Pull
  height: number
}

// ── Sizes ─────────────────────────────────────────────────────────────────────

function sizeOf(field: HTMLElement): Size {
  const { height, lineHeight, minHeight, maxHeight } = getComputedStyle(field)
  return {
    height: Number.parseFloat(height),
    limits: {
      line: Number.parseFloat(lineHeight),
      least: Number.parseFloat(minHeight),
      most: Number.parseFloat(maxHeight) || Number.POSITIVE_INFINITY,
    },
  }
}

// ── Driver ────────────────────────────────────────────────────────────────────

export function resizeByHandle(handle: HTMLElement | null): (() => void) | undefined {
  const field = handle?.parentElement?.querySelector<HTMLElement>(FIELD)
  if (!handle || !field) return undefined
  const listeners = new AbortController()
  const { signal } = listeners
  let grip: Grip | undefined

  const announce = (): void => {
    const { height, limits } = sizeOf(field)
    const { line, least, most } = limits
    const lines = String(linesIn(height, line))
    handle.ariaValueMin = String(linesIn(least, line))
    handle.ariaValueNow = lines
    handle.ariaValueText = lines
    handle.ariaValueMax = Number.isFinite(most) ? String(linesIn(most, line)) : null
  }

  const put = (height: number): void => {
    writeInstance(field, { '--ts-i-block-size': `${height}px` })
    field.setAttribute(RESIZED, '')
  }

  const fit = (): void => field.removeAttribute(RESIZED)

  const down = (event: PointerEvent): void => {
    if (grip || event.button !== PRIMARY_BUTTON) return
    const { height, limits } = sizeOf(field)
    const box = field.getBoundingClientRect()
    grip = {
      pointer: event.pointerId,
      offset: event.clientY - box.bottom,
      limits,
      pull: startPull({ height, edge: box.bottom }, box.height / height),
      height,
    }
    handle.setPointerCapture(event.pointerId)
    handle.setAttribute(DRAGGING, '')
  }

  const move = (event: PointerEvent): void => {
    if (grip?.pointer !== event.pointerId) return
    grip.pull = readPull(grip.pull, { height: grip.height, edge: field.getBoundingClientRect().bottom })
    const height = pulledHeight(grip.pull, event.clientY - grip.offset, grip.limits)
    if (height === grip.height) return
    grip.height = height
    put(height)
  }

  const release = (): void => {
    grip = undefined
    handle.removeAttribute(DRAGGING)
  }

  const keepFocus = (event: MouseEvent): void => {
    event.preventDefault()
    event.stopPropagation()
  }

  const key = (event: KeyboardEvent): void => {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const { height, limits } = sizeOf(field)
    const next = heightAfterKey(event.key, height, limits)
    if (next === undefined && !FIT_KEYS.has(event.key)) return
    event.preventDefault()
    if (next === undefined) fit()
    else if (next !== height) put(next)
  }

  const sizes = new ResizeObserver(announce)
  sizes.observe(field)
  handle.addEventListener('pointerdown', down, { signal })
  handle.addEventListener('pointermove', move, { signal })
  handle.addEventListener('lostpointercapture', release, { signal })
  handle.addEventListener('mousedown', keepFocus, { signal })
  handle.addEventListener('dblclick', fit, { signal })
  handle.addEventListener('keydown', key, { signal })

  return () => {
    listeners.abort()
    sizes.disconnect()
    fit()
  }
}

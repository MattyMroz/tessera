import { writeInstance } from '../../parts/instance'
import { heightAfterKey, linesIn, pulledHeight, readPull, startPull, type HeightLimits, type Pull } from './textarea-height'

// ── Types ─────────────────────────────────────────────────────────────────────

type Grip = {
  readonly pointer: number
  readonly offset: number
  readonly limits: HeightLimits
  pull: Pull
  height: number
}

// ── Constants ─────────────────────────────────────────────────────────────────

const PRIMARY_BUTTON = 0
const FIELD = "[data-slot='input']"
const RESIZED = 'data-resized'
const DRAGGING = 'data-dragging'
const FIT_KEYS: ReadonlySet<string> = new Set(['Enter', ' '])

// ── Readings ──────────────────────────────────────────────────────────────────

function heightOf({ height }: CSSStyleDeclaration): number {
  return Number.parseFloat(height)
}

function limitsOf({ lineHeight, minHeight, maxHeight }: CSSStyleDeclaration): HeightLimits {
  return {
    line: Number.parseFloat(lineHeight),
    least: Number.parseFloat(minHeight),
    most: Number.parseFloat(maxHeight) || Number.POSITIVE_INFINITY,
  }
}

function describe(handle: HTMLElement, name: string, value: string): void {
  if (handle.getAttribute(name) !== value) handle.setAttribute(name, value)
}

// ── Driver ────────────────────────────────────────────────────────────────────

export function resizeByHandle(handle: HTMLElement | null): (() => void) | undefined {
  const field = handle?.parentElement?.querySelector<HTMLElement>(FIELD)
  if (!handle || !field) return undefined
  let grip: Grip | undefined

  const announce = (): void => {
    const style = getComputedStyle(field)
    const { line, least, most } = limitsOf(style)
    const lines = String(linesIn(heightOf(style), line))
    describe(handle, 'aria-valuemin', String(linesIn(least, line)))
    describe(handle, 'aria-valuenow', lines)
    describe(handle, 'aria-valuetext', lines)
    if (Number.isFinite(most)) describe(handle, 'aria-valuemax', String(linesIn(most, line)))
    else handle.removeAttribute('aria-valuemax')
  }

  const put = (height: number): void => {
    writeInstance(field, { '--ts-i-block-size': `${height}px` })
    field.setAttribute(RESIZED, '')
  }

  const fit = (): void => field.removeAttribute(RESIZED)

  const move = (event: PointerEvent): void => {
    if (!grip || event.pointerId !== grip.pointer) return
    grip.pull = readPull(grip.pull, { height: grip.height, edge: field.getBoundingClientRect().bottom })
    const height = pulledHeight(grip.pull, event.clientY - grip.offset, grip.limits)
    if (height === grip.height) return
    grip.height = height
    put(height)
  }

  const release = (): void => {
    if (!grip) return
    if (handle.hasPointerCapture(grip.pointer)) handle.releasePointerCapture(grip.pointer)
    grip = undefined
    handle.removeAttribute(DRAGGING)
    handle.removeEventListener('pointermove', move)
    handle.removeEventListener('pointerup', release)
    handle.removeEventListener('pointercancel', release)
  }

  const down = (event: PointerEvent): void => {
    if (grip || event.button !== PRIMARY_BUTTON) return
    const style = getComputedStyle(field)
    const box = field.getBoundingClientRect()
    const height = heightOf(style)
    grip = {
      pointer: event.pointerId,
      offset: event.clientY - box.bottom,
      limits: limitsOf(style),
      pull: startPull({ height, edge: box.bottom }, box.height / height),
      height,
    }
    handle.setPointerCapture(event.pointerId)
    handle.setAttribute(DRAGGING, '')
    handle.addEventListener('pointermove', move)
    handle.addEventListener('pointerup', release)
    handle.addEventListener('pointercancel', release)
  }

  const keepFocus = (event: MouseEvent): void => {
    event.preventDefault()
    event.stopPropagation()
  }

  const key = (event: KeyboardEvent): void => {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const style = getComputedStyle(field)
    const height = heightAfterKey(event.key, heightOf(style), limitsOf(style))
    if (height === undefined && !FIT_KEYS.has(event.key)) return
    event.preventDefault()
    if (height === undefined) fit()
    else if (height !== heightOf(style)) put(height)
  }

  const sizes = new ResizeObserver(announce)
  sizes.observe(field)
  if (field.id) handle.setAttribute('aria-controls', field.id)
  handle.addEventListener('pointerdown', down)
  handle.addEventListener('mousedown', keepFocus)
  handle.addEventListener('dblclick', fit)
  handle.addEventListener('keydown', key)

  return () => {
    release()
    fit()
    sizes.disconnect()
    handle.removeEventListener('pointerdown', down)
    handle.removeEventListener('mousedown', keepFocus)
    handle.removeEventListener('dblclick', fit)
    handle.removeEventListener('keydown', key)
  }
}

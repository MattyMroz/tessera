import { readMotion } from '../../sliding/motion'

// ── Constants ─────────────────────────────────────────────────────────────────

export const HOLD_TIME = 1000

const REWIND = -4
const PRIMARY_BUTTON = 0
const KEYS: ReadonlySet<string> = new Set([' ', 'Enter'])
const FILL = "[data-slot='fill']"
const HOLDING = 'data-holding'
const RTL = ':dir(rtl)'

// ── Types ─────────────────────────────────────────────────────────────────────

export type HoldOptions = { ready(): boolean; onHeld(): void }

// ── Hold ──────────────────────────────────────────────────────────────────────

export function connectHold(button: HTMLElement, { ready, onHeld }: HoldOptions): () => void {
  let growth: Animation | undefined
  let held = false

  const forget = (): void => {
    growth?.cancel()
    growth = undefined
  }
  const settle = (): void => {
    if (!held) {
      forget()
      return
    }
    held = false
    button.removeAttribute(HOLDING)
    onHeld()
  }
  const grow = (fill: Element): Animation => {
    const still = readMotion(button).choice <= 0
    const away = button.matches(RTL) ? '100% 0' : '-100% 0'
    const frames: Keyframe[] = still ? [{ opacity: 0 }, { opacity: 1 }] : [{ translate: away }, { translate: '0 0' }]
    const animation = fill.animate(frames, { duration: HOLD_TIME, easing: 'linear', fill: 'both' })
    animation.onfinish = settle
    return animation
  }
  const hold = (): void => {
    const fill = button.querySelector(FILL)
    if (held || !fill || !ready()) return
    held = true
    button.setAttribute(HOLDING, '')
    if (growth?.playState === 'finished') forget()
    if (growth) growth.updatePlaybackRate(1)
    else growth = grow(fill)
  }
  const release = (): void => {
    if (!held) return
    held = false
    button.removeAttribute(HOLDING)
    growth?.updatePlaybackRate(REWIND)
  }

  const down = (event: PointerEvent): void => {
    if (event.button === PRIMARY_BUTTON) hold()
  }
  const keyDown = (event: KeyboardEvent): void => {
    if (!KEYS.has(event.key)) return
    event.preventDefault()
    if (!event.repeat) hold()
  }
  const keyUp = (event: KeyboardEvent): void => {
    if (!KEYS.has(event.key)) return
    event.preventDefault()
    release()
  }
  const menu = (event: Event): void => {
    if (held) event.preventDefault()
  }

  button.addEventListener('pointerdown', down)
  button.addEventListener('pointerup', release)
  button.addEventListener('pointercancel', release)
  button.addEventListener('pointerleave', release)
  button.addEventListener('keydown', keyDown)
  button.addEventListener('keyup', keyUp)
  button.addEventListener('blur', release)
  button.addEventListener('contextmenu', menu)
  return () => {
    held = false
    forget()
    button.removeEventListener('pointerdown', down)
    button.removeEventListener('pointerup', release)
    button.removeEventListener('pointercancel', release)
    button.removeEventListener('pointerleave', release)
    button.removeEventListener('keydown', keyDown)
    button.removeEventListener('keyup', keyUp)
    button.removeEventListener('blur', release)
    button.removeEventListener('contextmenu', menu)
  }
}

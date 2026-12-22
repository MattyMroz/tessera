import { readMotion } from '../../sliding/motion'

// ── Constants ─────────────────────────────────────────────────────────────────

export const HOLD_TIME = 1000

const LAYERS = ['fill', 'over'] as const
const SMOOTH = 'linear'
const STEPPED = 'steps(4, jump-start)'
const REWIND = -4
const PRIMARY_BUTTON = 0
const KEYS: ReadonlySet<string> = new Set([' ', 'Enter'])
const DISABLED = ':disabled'
const RTL = ':dir(rtl)'
const HERE = '0 0'
const LEFT = '-100% 0'
const RIGHT = '100% 0'

// ── Types ─────────────────────────────────────────────────────────────────────

type Layer = (typeof LAYERS)[number]

export type HoldOptions = { ready(): boolean; onHeld(): void }

// ── Hold ──────────────────────────────────────────────────────────────────────

export function holdFrames(rtl: boolean): Readonly<Record<Layer, Keyframe[]>> {
  return {
    fill: [{ translate: rtl ? RIGHT : LEFT }, { translate: HERE }],
    over: [{ translate: rtl ? LEFT : RIGHT }, { translate: HERE }],
  }
}

export function connectHold(button: HTMLElement, { ready, onHeld }: HoldOptions): () => void {
  const listening = new AbortController()
  const { signal } = listening
  let growth: Animation[] = []
  let held = false
  let spent = false

  const layer = (name: Layer | 'hold'): Element | null => button.querySelector(`[data-slot='${name}']`)
  const forget = (): void => {
    for (const animation of growth) animation.cancel()
    growth = []
  }
  const fade = (): void => {
    const leaving = layer('hold')?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: readMotion(button).hoverOut, fill: 'forwards' })
    if (!leaving) return
    growth.push(leaving)
    leaving.onfinish = forget
  }
  const settle = (): void => {
    if (!held) {
      forget()
      return
    }
    held = false
    spent = true
    fade()
    onHeld()
  }
  const grow = (): void => {
    const frames = holdFrames(button.matches(RTL))
    const easing = readMotion(button).choice > 0 ? SMOOTH : STEPPED
    growth = LAYERS.flatMap((name) => layer(name)?.animate(frames[name], { duration: HOLD_TIME, easing, fill: 'both' }) ?? [])
    const [first] = growth
    if (first) first.onfinish = settle
  }
  const hold = (): void => {
    if (held || !ready() || button.matches(DISABLED)) return
    held = true
    if (growth[0]?.playState === 'finished') forget()
    if (growth.length === 0) grow()
    else for (const animation of growth) animation.updatePlaybackRate(1)
  }
  const release = (): void => {
    if (!held) return
    held = false
    for (const animation of growth) animation.updatePlaybackRate(REWIND)
  }

  const down = (event: PointerEvent): void => {
    spent = false
    if (event.button !== PRIMARY_BUTTON) return
    if (event.target instanceof Element && event.target.hasPointerCapture(event.pointerId)) event.target.releasePointerCapture(event.pointerId)
    hold()
  }
  const keyDown = (event: KeyboardEvent): void => {
    if (!KEYS.has(event.key)) return
    if (event.repeat || ready()) event.preventDefault()
    if (event.repeat) return
    spent = false
    hold()
  }
  const keyUp = (event: KeyboardEvent): void => {
    if (!KEYS.has(event.key)) return
    if (held || spent) event.preventDefault()
    release()
  }
  const click = (event: MouseEvent): void => {
    const own = spent && event.detail > 0
    spent = false
    if (!own) return
    event.preventDefault()
    event.stopPropagation()
  }
  const menu = (event: Event): void => {
    if (held) event.preventDefault()
  }

  button.addEventListener('pointerdown', down, { signal })
  button.addEventListener('pointerup', release, { signal })
  button.addEventListener('pointercancel', release, { signal })
  button.addEventListener('pointerleave', release, { signal })
  button.addEventListener('blur', release, { signal })
  button.addEventListener('keydown', keyDown, { signal })
  button.addEventListener('keyup', keyUp, { signal })
  button.addEventListener('click', click, { signal })
  button.addEventListener('contextmenu', menu, { signal })
  return () => {
    listening.abort()
    held = false
    forget()
  }
}

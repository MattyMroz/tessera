import { TAP_SLOP } from '../../parts/range'
import { magnet } from './splitter-magnet'

// ── Constants ─────────────────────────────────────────────────────────────────

export const HALF: readonly number[] = [0.5]

const SHUT_AT = 0.5
const KEY_STEP = 8
const SHIFT_FACTOR = 10

// ── Types ─────────────────────────────────────────────────────────────────────

export type Side = 'before' | 'after'

export type Limit = { readonly min: number; readonly collapsible: boolean }

export type Pair = { readonly room: number; readonly gap: number } & Readonly<Record<Side, Limit>>

export type Split = { readonly before: number; readonly after: number; readonly shut: Side | null; readonly over: number; readonly held: boolean }

export type Turn = 'forward' | 'back' | 'first' | 'last' | 'toggle'

// ── Splits ────────────────────────────────────────────────────────────────────

function within(position: number, { room, before, after }: Pair): number {
  return Math.max(before.min, Math.min(room - after.min, position))
}

function dragged(position: number, pair: Pair, held: boolean): Split {
  const before = within(position, pair)
  return { before, after: pair.room - before, shut: null, over: position - before, held }
}

function stopsIn(shares: readonly number[], pair: Pair): number[] {
  return shares.map((share) => share * pair.room).filter((stop) => within(stop, pair) === stop)
}

export function openAt(position: number, pair: Pair): Split {
  return dragged(within(position, pair), pair, false)
}

export function shutAt(side: Side, { room, gap }: Pair): Split {
  const whole = room + gap
  const [before, after] = side === 'before' ? [0, whole] : [whole, 0]
  return { before, after, shut: side, over: 0, held: false }
}

export function dragTo(position: number, pair: Pair, shut: Side | null, shares: readonly number[]): Split {
  const gives = (side: Side, size: number): boolean => {
    const { min, collapsible } = pair[side]
    return collapsible && size < min * SHUT_AT + (shut === side ? TAP_SLOP : 0)
  }
  if (gives('before', position)) return shutAt('before', pair)
  if (gives('after', pair.room - position)) return shutAt('after', pair)
  const pulled = magnet(position, stopsIn(shares, pair))
  return dragged(pulled.position, pair, pulled.held)
}

export function reopened(side: Side, size: number, pair: Pair): Split {
  return openAt(side === 'before' ? size : pair.room - size, pair)
}

export function sharedBy(before: number, after: number, pair: Pair): Split {
  return openAt(before + after > 0 ? (pair.room * before) / (before + after) : 0, pair)
}

// ── Keys ──────────────────────────────────────────────────────────────────────

export function turnOf(key: string, vertical: boolean, mirrored: boolean): Turn | undefined {
  const turns: Readonly<Record<string, Turn>> = {
    [vertical ? 'ArrowDown' : mirrored ? 'ArrowLeft' : 'ArrowRight']: 'forward',
    [vertical ? 'ArrowUp' : mirrored ? 'ArrowRight' : 'ArrowLeft']: 'back',
    Home: 'first',
    End: 'last',
    Enter: 'toggle',
  }
  return Object.hasOwn(turns, key) ? turns[key] : undefined
}

export function turned(turn: Turn, now: Split, kept: Readonly<Record<Side, number>>, pair: Pair, shift: boolean): Split {
  if (turn === 'first') return openAt(Number.NEGATIVE_INFINITY, pair)
  if (turn === 'last') return openAt(Number.POSITIVE_INFINITY, pair)
  if (turn === 'toggle') {
    if (now.shut) return reopened(now.shut, kept[now.shut], pair)
    if (pair.before.collapsible) return shutAt('before', pair)
    return pair.after.collapsible ? shutAt('after', pair) : now
  }
  if (now.shut) return now.shut === (turn === 'forward' ? 'before' : 'after') ? reopened(now.shut, 0, pair) : now
  const step = KEY_STEP * (shift ? SHIFT_FACTOR : 1)
  return openAt(now.before + (turn === 'forward' ? step : -step), pair)
}

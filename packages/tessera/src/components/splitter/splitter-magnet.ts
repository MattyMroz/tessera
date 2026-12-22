// ── Constants ─────────────────────────────────────────────────────────────────

export const MAGNET_REACH = 12

const HOLD_SHARE = 1 / 3

// ── Types ─────────────────────────────────────────────────────────────────────

export type Pulled = { readonly position: number; readonly held: boolean }

// ── Magnets ───────────────────────────────────────────────────────────────────

function nearest(position: number, stops: readonly number[]): number | undefined {
  return stops.reduce<number | undefined>((best, stop) => (best === undefined || Math.abs(stop - position) < Math.abs(best - position) ? stop : best), undefined)
}

function fieldOf(stop: number, stops: readonly number[], reach: number): number {
  return Math.min(reach, ...stops.filter((other) => other !== stop).map((other) => Math.abs(other - stop) / 2))
}

export function magnet(position: number, stops: readonly number[], reach: number = MAGNET_REACH): Pulled {
  const stop = nearest(position, stops)
  if (stop === undefined) return { position, held: false }
  const field = fieldOf(stop, stops, reach)
  const hold = field * HOLD_SHARE
  const away = Math.abs(position - stop)
  if (away <= hold) return { position: stop, held: true }
  if (away >= field) return { position, held: false }
  const part = (away - hold) / (field - hold)
  return { position: stop + Math.sign(position - stop) * field * part ** (1 - HOLD_SHARE), held: false }
}

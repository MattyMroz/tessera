// ── Constants ─────────────────────────────────────────────────────────────────

const SAME_LINE = 0.01
const NOTICED = 0.5
const HELD_SHARE = 0.25

// ── Types ─────────────────────────────────────────────────────────────────────

export type HeightLimits = { readonly line: number; readonly least: number; readonly most: number }

export type Reading = { readonly height: number; readonly edge: number }

export type Pull = {
  readonly start: Reading
  readonly now: Reading
  readonly scale: number
  readonly share: number
}

// ── Heights ───────────────────────────────────────────────────────────────────

function within(height: number, { least, most }: HeightLimits): number {
  return Math.max(least, Math.min(most, height))
}

export function linesIn(height: number, line: number): number {
  return Math.round(height / line)
}

export function heightAfterKey(key: string, height: number, limits: HeightLimits): number | undefined {
  const lines = height / limits.line
  if (key === 'ArrowDown') return within((Math.floor(lines + SAME_LINE) + 1) * limits.line, limits)
  if (key === 'ArrowUp') return within((Math.ceil(lines - SAME_LINE) - 1) * limits.line, limits)
  if (key === 'Home') return limits.least
  return key === 'End' && Number.isFinite(limits.most) ? limits.most : undefined
}

// ── Pulls ─────────────────────────────────────────────────────────────────────

export function startPull(start: Reading, scale: number): Pull {
  return { start, now: start, scale, share: scale }
}

export function readPull(pull: Pull, now: Reading): Pull {
  const grown = now.height - pull.now.height
  return { ...pull, now, share: Math.abs(grown) < NOTICED ? pull.share : (now.edge - pull.now.edge) / grown }
}

export function pulledHeight({ start, now, scale, share }: Pull, wantedEdge: number, limits: HeightLimits): number {
  const held = share < scale * HELD_SHARE
  return within(held ? start.height + (wantedEdge - start.edge) / scale : now.height + (wantedEdge - now.edge) / share, limits)
}

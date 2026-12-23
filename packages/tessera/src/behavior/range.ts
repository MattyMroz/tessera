export type Range = { readonly min: number; readonly max: number; readonly step?: number | undefined }

type Limits = { readonly low: number; readonly high: number }

type Grid = { readonly start: number; readonly step: number; readonly last: number }

const ROUNDING = 1e-9
const MOST_DECIMALS = 100

export function holdInRange(value: number, range: Range): number {
  const { low, high } = readLimits(range)
  const held = Math.min(high, Math.max(low, value))
  if (Number.isFinite(held)) return held
  return Number.isFinite(low) ? low : Math.min(high, 0)
}

export function snapToStep(value: number, range: Range): number {
  const held = holdInRange(value, range)
  const grid = readGrid(range)
  return grid ? takePlace(Math.round((held - grid.start) / grid.step), grid) : held
}

export function moveBySteps(value: number, steps: number, range: Range): number {
  const stepped = { ...range, step: isStep(range.step) ? range.step : 1 }
  if (Number.isNaN(value)) return holdInRange(steps < 0 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY, stepped)
  const grid = readGrid(stepped)
  if (!grid || steps === 0) return snapToStep(value, stepped)
  const place = (holdInRange(value, stepped) - grid.start) / grid.step
  const from = settle(place, steps > 0 ? Math.floor : Math.ceil)
  return snapToStep(takePlace(from + steps, grid), stepped)
}

export function toShare(value: number, range: Range): number {
  const { low, high } = readLimits(range)
  const length = high - low
  return length > 0 && Number.isFinite(length) ? (holdInRange(value, range) - low) / length : 0
}

export function fromShare(share: number, range: Range): number {
  const { low, high } = readLimits(range)
  return snapToStep(low + Math.min(1, Math.max(0, share)) * (high - low), range)
}

export function listSteps(range: Range): readonly number[] {
  const grid = readGrid(range)
  if (!grid || !Number.isFinite(grid.last)) return []
  return Array.from({ length: grid.last + 1 }, (_, place) => takePlace(place, grid))
}

function readLimits({ min, max }: Range): Limits {
  const low = Number.isNaN(min) ? Number.NEGATIVE_INFINITY : min
  const high = Number.isNaN(max) ? Number.POSITIVE_INFINITY : max
  return low <= high ? { low, high } : { low: high, high: low }
}

function readGrid(range: Range): Grid | undefined {
  if (!isStep(range.step)) return undefined
  const { low, high } = readLimits(range)
  const start = Number.isFinite(low) ? low : 0
  return { start, step: range.step, last: settle((high - start) / range.step, Math.floor) }
}

function takePlace(place: number, { start, step, last }: Grid): number {
  const decimals = Math.min(MOST_DECIMALS, Math.max(countDecimals(start), countDecimals(step)))
  return Number((start + Math.min(place, last) * step).toFixed(decimals)) + 0
}

function settle(place: number, round: (place: number) => number): number {
  const nearest = Math.round(place)
  return Math.abs(place - nearest) <= ROUNDING * Math.max(1, Math.abs(place)) ? nearest : round(place)
}

function isStep(step: number | undefined): step is number {
  return step !== undefined && Number.isFinite(step) && step > 0
}

function countDecimals(number: number): number {
  const [digits = '', power = '0'] = String(number).split('e')
  return Math.max(0, (digits.split('.')[1]?.length ?? 0) - Number(power))
}

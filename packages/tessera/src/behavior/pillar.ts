const MILLISECONDS_PER_SECOND = 1000
const NUMBER_WITH_UNIT = /^(-?[\d.]+(?:e-?\d+)?)(px|ms|s)?$/

export type PillarName = `--ts-${string}`

export function toNumber(name: PillarName, written: string): number {
  const [, amount, unit] = NUMBER_WITH_UNIT.exec(written.trim()) ?? []
  if (amount === undefined) throw new Error(`${name} is "${written.trim()}", not a number: register it with @property in its pillar`)
  return unit === 's' ? Number(amount) * MILLISECONDS_PER_SECOND : Number(amount)
}

export function readPillar(element: Element, name: PillarName): number {
  return toNumber(name, getComputedStyle(element).getPropertyValue(name))
}

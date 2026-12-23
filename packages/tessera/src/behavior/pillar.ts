const MILLISECONDS_PER_SECOND = 1000
const NUMBER_WITH_UNIT = /^(-?[\d.]+(?:e-?\d+)?)(px|ms|s)?$/
const ON_EVERY_STYLED_PAGE = '--ts-size-cell'
const NO_STYLES = "This page has no styles of Tessera, so every size and time is 0. Import '@mattymroz/tessera/tessera.css' in the app."

export type PillarName = `--ts-${string}`

let isWarned = false

export function toNumber(name: PillarName, written: string): number {
  const [, amount, unit] = NUMBER_WITH_UNIT.exec(written.trim()) ?? []
  if (amount === undefined) throw new Error(`${name} is "${written.trim()}", not a number: register it with @property in its pillar`)
  return unit === 's' ? Number(amount) * MILLISECONDS_PER_SECOND : Number(amount)
}

export function readPillar(element: Element, name: PillarName): number {
  const written = getComputedStyle(element).getPropertyValue(name)
  return written === '' && hasNoStyles(element.ownerDocument) ? 0 : toNumber(name, written)
}

function hasNoStyles({ documentElement }: Document): boolean {
  if (getComputedStyle(documentElement).getPropertyValue(ON_EVERY_STYLED_PAGE) !== '') return false
  if (!isWarned) console.warn(NO_STYLES)
  isWarned = true
  return true
}

export type Finding = { readonly what: string; readonly where: string }

export const CLOSE = 0.05

export function gather(findings: readonly Finding[]): string[] {
  const places = new Map<string, string[]>()
  for (const { what, where } of findings) places.set(what, [...(places.get(what) ?? []), where])
  return [...places].map(([what, [first, ...rest]]) => `${what}, ${first}${rest.length > 0 ? ` and in ${rest.length} more places` : ''}`)
}

export function compareLengths(what: string, given: number, wanted: number, where: string): Finding[] {
  return Math.abs(given - wanted) <= CLOSE ? [] : [{ what, where: `${round(given)}px instead of ${round(wanted)}px ${where}` }]
}

export function round(length: number): number {
  return Number(length.toFixed(2))
}

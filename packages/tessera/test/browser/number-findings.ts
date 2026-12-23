import type { Page } from '@playwright/test'
import { WIDE } from './number-letters'
import type { Claim, Place } from './number-words'
import { CORNERS, SIZES } from './open'
import { isSame, readValues, show, type Look } from './pillar-values'

type Finding = { readonly thing: string; readonly text: string; readonly place: Place }

const HEIGHT = 900
const CLOSE = 0.02
const SPACING = /-spacing$/
const FREE_OF_PIXELS = /^--ts-(?:size-stroke|type-\w+-size|layout-text|motion-word)$/

export async function findDifferences(page: Page, claims: readonly Claim[], names: readonly string[]): Promise<string[]> {
  const findings: Finding[] = []
  const places = [...new Set(claims.map(({ place }) => JSON.stringify(place)))]
  for (const place of places) {
    const here = claims.filter((claim) => JSON.stringify(claim.place) === place)
    const { width = WIDE, ...choices } = here[0]?.place ?? {}
    await page.setViewportSize({ width, height: HEIGHT })
    const look = await readValues(page, choices, names)
    findings.push(...here.flatMap((claim) => compare(claim, look)))
  }
  return gather(findings)
}

export async function findBadLengths(page: Page, scale: number, names: readonly string[]): Promise<string[]> {
  const findings: Finding[] = []
  for (const corners of CORNERS) {
    let smaller: Look | undefined
    for (const size of SIZES) {
      const look = await readValues(page, { size, corners }, names)
      findings.push(...names.flatMap((name) => judgeLength(name, look, smaller, scale)).map((finding) => ({ ...finding, place: { size, corners } })))
      smaller = look
    }
  }
  return gather(findings)
}

function compare({ at, column, says, variable, place, expect, slack }: Claim, look: Look): Finding[] {
  const given = look(variable)
  const finding = { thing: `${at}, ${column}, ${variable}`, place }
  try {
    const wanted = expect(look)
    if (isSame(wanted, given, slack)) return []
    if (given.kind === 'nothing') return [{ thing: `${at}, ${variable}`, text: `${at}: no pillar gives a value to ${variable}`, place }]
    return [{ ...finding, text: `${at}, ${column}: the table says ${says} (${show(wanted)}), the browser gives ${show(given)} in ${variable}` }]
  } catch (error) {
    return [{ ...finding, text: `${at}, ${column}: nobody can count ${says}, because ${error instanceof Error ? error.message : String(error)}` }]
  }
}

function judgeLength(name: string, look: Look, smaller: Look | undefined, scale: number): Omit<Finding, 'place'>[] {
  const value = look(name)
  const before = smaller?.(name)
  if (value.kind !== 'length' || SPACING.test(name)) return []
  const pixels = value.amount * scale
  const isBroken = !FREE_OF_PIXELS.test(name) && Math.abs(pixels - Math.round(pixels)) > CLOSE
  const isShrunk = before?.kind === 'length' && value.amount < before.amount - CLOSE
  return [
    ...(isBroken ? [{ thing: `${name}, pixels`, text: `${name} takes ${pixels.toFixed(2)} pixels of the screen` }] : []),
    ...(isShrunk ? [{ thing: `${name}, steps`, text: `${name} is ${show(value)}, less than ${show(before)} in the step before,` }] : []),
  ]
}

function gather(findings: readonly Finding[]): string[] {
  const things = new Map<string, Finding[]>()
  for (const finding of findings) things.set(finding.thing, [...(things.get(finding.thing) ?? []), finding])
  return [...things.values()].flatMap(([first, ...rest]) => {
    if (!first) return []
    const where = Object.values(first.place).join(' ') || 'the start'
    return [`${first.text} at ${where}${rest.length > 0 ? ` and in ${rest.length} more places` : ''}`]
  })
}

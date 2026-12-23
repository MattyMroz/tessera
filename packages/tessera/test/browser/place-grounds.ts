import type { Page } from '@playwright/test'
import type { Claim } from './number-words'
import { show, type Color, type Value } from './pillar-values'
import { readPixels, type Point } from './picture'

type Place = { readonly name: string; readonly mode: string; readonly points: readonly Point[] }

export type Ground = Omit<Place, 'points'> & { readonly paints: ReadonlyMap<string, Color> }

const CLOSE = 2
const SEEN = 'transparent'
const COMPUTED = '--ts-own-ground'
const INK = '--ts-color-ink'
const SOLID = /^--ts-(?:depth-(?:tile|raised)|state-\d-solid)$/

export function pickSolids(claims: readonly Claim[]): Claim[] {
  return claims.filter(({ variable }) => SOLID.test(variable))
}

export async function readGrounds(page: Page, solids: readonly Claim[]): Promise<Ground[]> {
  const names = [SEEN, COMPUTED, INK, ...new Set(solids.map(({ variable }) => variable))]
  const styles = names.map((name) => (name.startsWith('--') ? `var(${name})` : name))
  const places = await page.evaluate(paintSwatches, styles)
  const colors = await readPixels(page, places.flatMap(({ points }) => points))
  return places.map(({ name, mode }, index) => {
    const own = colors.slice(index * names.length, (index + 1) * names.length)
    return { name, mode, paints: new Map(names.flatMap((paint, at) => (own[at] ? [[paint, own[at]] as const] : []))) }
  })
}

export function judgeGround({ name, mode, paints }: Ground, solids: readonly Claim[]): string[] {
  const look = (paint: string): Value => {
    const color = paints.get(paint)
    return color ? { kind: 'color', color } : { kind: 'nothing' }
  }
  const onSeen = (paint: string): Value => look(paint === COMPUTED ? SEEN : paint)
  return [
    ...judge(`${name} in ${mode}: ${COMPUTED}`, look(COMPUTED), look(SEEN)),
    ...solids.filter(({ place }) => place.mode === mode).flatMap(({ variable, says, expect }) => judge(`${name} in ${mode}: ${variable} (${says})`, look(variable), expect(onSeen))),
  ]
}

function judge(what: string, given: Value, wanted: Value): string[] {
  if (given.kind !== 'color' || wanted.kind !== 'color') return [`${what} is not a color`]
  const gap = Math.max(...given.color.map((channel, index) => Math.abs(Math.round(channel * 255) - Math.round((wanted.color[index] ?? 0) * 255))))
  return gap <= CLOSE ? [] : [`${what} is ${show(given)} instead of ${show(wanted)}`]
}

function paintSwatches(styles: readonly string[]): Place[] {
  const places = [...document.querySelectorAll('main, [data-ground]')]
  const rows = places.map((place) => {
    const row = place.insertBefore(document.createElement('div'), place.firstChild)
    row.style.display = 'flex'
    for (const style of styles) {
      const swatch = row.appendChild(document.createElement('i'))
      swatch.setAttribute('data-block', '')
      swatch.style.cssText = `block-size: 8px; inline-size: 8px; background: ${style}`
    }
    return { place, swatches: [...row.children] }
  })
  return rows.map(({ place, swatches }) => {
    const grounds: string[] = []
    for (let around: Element | null | undefined = place; around; around = around.parentElement?.closest('main, [data-ground]')) grounds.unshift(around.getAttribute('data-ground') ?? 'page')
    const points = swatches.map((swatch) => {
      const { left, top, width, height } = swatch.getBoundingClientRect()
      return { x: left + scrollX + width / 2, y: top + scrollY + height / 2 }
    })
    return { name: grounds.join(' > '), mode: place.closest('[data-mode]')?.getAttribute('data-mode') ?? 'light', points }
  })
}

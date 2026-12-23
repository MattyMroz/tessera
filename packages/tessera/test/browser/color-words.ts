import type { Page } from '@playwright/test'
import { apcaOf, ratioOf } from './contrast'
import type { Limits } from './limits'
import { colorAt, type Box, type Picture } from './picture'
import { showColor, toColor, type Color } from './pillar-values'

type Role = (typeof ROLES)[number]

type Words = {
  readonly name: string
  readonly isOff: boolean
  readonly scale: number
  readonly color: string
  readonly inks: readonly string[]
  readonly line: Box
}

const ROLES = ['ink', 'quiet', 'danger', 'on-ink', 'on-ink-quiet', 'on-accent', 'keyword', 'string', 'constant', 'function', 'comment'] as const
const CLOSE = 0.002

export async function readWords(page: Page): Promise<Words[]> {
  const inks = ROLES.map((role) => `var(--ts-color-${role})`)
  return page.evaluate(listWords, inks)
}

export function judgeWords(words: readonly Words[], picture: Picture, limits: Limits): string[] {
  return words.flatMap(({ name, isOff, scale, color, inks, line }) => {
    const letters = toColor(color)
    if (isOff || letters[3] === 0) return []
    const ground = findGround(picture, line, scale)
    const role = ROLES[inks.findIndex((ink) => isSame(toColor(ink), letters))]
    if (!role) return [`the words ${name} have the color ${showColor(letters)}, which no role has`]
    const problem = judgeRole(role, letters, ground, limits)
    return problem === undefined ? [] : [`the words ${name} in ${role} ${showColor(letters)} on ${showColor(ground)} have ${problem}`]
  })
}

export function judgeContrast(words: readonly Words[], picture: Picture, least: number): string[] {
  return words.flatMap(({ name, isOff, scale, color, line }) => {
    const letters = toColor(color)
    if (isOff || letters[3] === 0) return []
    const ratio = ratioOf(letters, findGround(picture, line, scale))
    return ratio >= least ? [] : [`the words ${name} have the contrast ${ratio.toFixed(2)} : 1, less than ${least} : 1`]
  })
}

function judgeRole(role: Role, letters: Color, ground: Color, { inkApca, quietRatio, quietApca, dangerRatio }: Limits): string | undefined {
  if (role === 'on-accent') return undefined
  const [apca, ratio] = [Math.round(apcaOf(letters, ground)), ratioOf(letters, ground)]
  if (role === 'ink' || role === 'on-ink') return apca >= inkApca ? undefined : `APCA ${apca}, less than ${inkApca}`
  const least = role === 'danger' ? dangerRatio : quietRatio
  if (ratio < least) return `the contrast ${ratio.toFixed(2)} : 1, less than ${least} : 1`
  const isQuiet = role === 'quiet' || role === 'on-ink-quiet'
  return isQuiet && apca < quietApca ? `APCA ${apca}, less than ${quietApca}` : undefined
}

function findGround(picture: Picture, { x, y, width, height }: Box, scale: number): Color {
  const counts = new Map<string, { readonly color: Color; readonly count: number }>()
  for (let row = Math.ceil(y * scale); row < Math.floor((y + height) * scale); row += 1) {
    for (let column = Math.ceil(x * scale); column < Math.floor((x + width) * scale); column += 1) {
      const color = colorAt(picture, column, row)
      counts.set(color.join(' '), { color, count: (counts.get(color.join(' '))?.count ?? 0) + 1 })
    }
  }
  const [most] = [...counts.values()].toSorted((first, second) => second.count - first.count)
  if (!most) throw new Error('There is no ground under these words')
  return most.color
}

function isSame(first: Color, second: Color): boolean {
  return first.every((channel, index) => Math.abs(channel - (second[index] ?? 0)) <= CLOSE)
}

function listWords(inks: readonly string[]): Words[] {
  const SHADOW = 32
  const words: Words[] = []
  const popups = [...document.querySelectorAll("[data-block='layer'] [data-block='surface']")].filter((popup) => popup.checkVisibility())
  const isUnderPopup = (host: Element, line: DOMRect): boolean =>
    popups.some((popup) => {
      const { left, right, top, bottom } = popup.getBoundingClientRect()
      const isNear = left - SHADOW < line.right && right + SHADOW > line.left && top - SHADOW < line.bottom && bottom + SHADOW > line.top
      return isNear && host.compareDocumentPosition(popup) === Node.DOCUMENT_POSITION_FOLLOWING
    })
  const add = (host: HTMLElement, text: string, line: DOMRect | undefined, color: string): void => {
    if (!line || line.width < 2 || line.height < 2 || text === '' || !host.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return
    const above = document.elementFromPoint(line.x + line.width / 2, line.y + line.height / 2)
    if (!above || !(host.contains(above) || above.contains(host)) || isUnderPopup(host, line)) return
    const inkOf = (style: string): string => {
      host.style.setProperty('outline-color', `color-mix(in srgb, ${style}, ${style})`)
      return getComputedStyle(host).outlineColor
    }
    const example = (host.closest('[data-demo]') ?? document.querySelector('[data-demo]'))?.getAttribute('data-demo')
    words.push({
      name: `"${text.slice(0, 30)}" in ${example}`,
      isOff: host.closest(":disabled, [aria-disabled='true'], [data-disabled]") !== null,
      scale: devicePixelRatio,
      color: inkOf(color),
      inks: inks.map(inkOf),
      line: { x: line.x, y: line.y, width: line.width, height: line.height },
    })
    host.style.removeProperty('outline-color')
  }
  const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  for (let text = texts.nextNode(); text; text = texts.nextNode()) {
    const range = document.createRange()
    range.selectNodeContents(text)
    if (text.parentElement) add(text.parentElement, text.textContent?.trim() ?? '', range.getClientRects()[0], 'currentcolor')
  }
  for (const input of document.querySelectorAll('input, textarea')) {
    if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement)) continue
    const pseudo = input.value === '' ? '::placeholder' : undefined
    add(input, input.value || input.placeholder, input.getBoundingClientRect(), getComputedStyle(input, pseudo).color)
  }
  return words
}

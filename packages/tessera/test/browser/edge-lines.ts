import type { Page } from '@playwright/test'
import { round, type Finding } from './findings'

type Edges = { readonly left: number; readonly top: number; readonly right: number; readonly bottom: number }

type Letter = { readonly text: string; readonly box: Edges | undefined; readonly isCovered: boolean }

type Words = {
  readonly name: string
  readonly letters: readonly Letter[]
  readonly clip: Edges | undefined
  readonly around: Edges
  readonly layer: number
  readonly isInChosenColumns: boolean
}

type Line = { readonly words: Words; readonly text: string; readonly isCovered: boolean; readonly boxes: readonly Edges[]; readonly box: Edges }

const CLOSE = 1
const COVERED = 3
const FEWEST = 3
const WRITTEN_DOWN = 0.5

export async function readLines(page: Page): Promise<Line[]> {
  return (await page.evaluate(listWords)).flatMap(splitLines)
}

export function judgeLines(lines: readonly Line[]): Finding[] {
  const written = [...new Set(lines.map(({ words }) => words))].filter(({ isInChosenColumns }) => !isInChosenColumns).map((words) => lines.filter((line) => line.words === words)).filter(isWrittenDown)
  return [
    ...lines.flatMap(({ words: { name, around }, text, box }) => findSidesOutside(box, around).map((side) => ({ what: `the words ${name} stand outside of the thing around them`, where: `"${text}" ${side}` }))),
    ...lines.filter(({ isCovered }) => isCovered).map(({ words: { name }, text }) => ({ what: `something lies on the words ${name}`, where: `on "${text}"` })),
    ...written.map((own) => ({ what: `the words ${own[0]?.words.name} are written from the top to the bottom`, where: `"${own.map(({ text }) => text).join('|').slice(0, 40)}"` })),
    ...lines.flatMap((line, index) => lines.slice(index + 1).flatMap((other) => (isOver(line, other) ? [{ what: `the words ${line.words.name} and ${other.words.name} lie on each other`, where: `"${line.text}" on "${other.text}"` }] : []))),
  ]
}

function isWrittenDown(lines: readonly Line[]): boolean {
  const short = lines.filter(({ text }) => text.length < FEWEST).length
  return lines.length > FEWEST && short > lines.length * WRITTEN_DOWN
}

function findSidesOutside(box: Edges, around: Edges): string[] {
  const outside = { left: around.left - box.left, right: box.right - around.right, top: around.top - box.top, bottom: box.bottom - around.bottom }
  return Object.entries(outside).flatMap(([side, distance]) => (distance > CLOSE ? [`by ${round(distance)}px on the ${side}`] : []))
}

function isOver(first: Line, second: Line): boolean {
  if (first.words === second.words || first.words.layer !== second.words.layer || !isCrossing(first.box, second.box)) return false
  return first.boxes.some((letter) => second.boxes.some((other) => isCrossing(letter, other)))
}

function isCrossing(first: Edges, second: Edges): boolean {
  const across = Math.min(first.right, second.right) - Math.max(first.left, second.left)
  const down = Math.min(first.bottom, second.bottom) - Math.max(first.top, second.top)
  return across > CLOSE && down > COVERED
}

function splitLines(words: Words): Line[] {
  const { letters, clip } = words
  const rows: { readonly at: number; readonly box: Edges }[][] = []
  letters.forEach(({ text, box }, at) => {
    if (!box || text.trim() === '' || !isSeen(box, clip)) return
    const row = rows.at(-1)
    const first = row?.[0]?.box
    const isBeside = first && Math.abs(box.top + box.bottom - first.top - first.bottom) < first.bottom - first.top
    if (row && isBeside) row.push({ at, box })
    else rows.push([{ at, box }])
  })
  return rows.map((row) => {
    const own = letters.slice(row[0]?.at, (row.at(-1)?.at ?? 0) + 1)
    const boxes = row.map(({ box }) => box)
    return { words, text: own.map(({ text }) => text).join(''), isCovered: row.some(({ at }) => letters[at]?.isCovered), boxes, box: joinBoxes(boxes, clip) }
  })
}

function isSeen({ left, top, right, bottom }: Edges, clip: Edges | undefined): boolean {
  if (!clip) return true
  const [across, down] = [(left + right) / 2, (top + bottom) / 2]
  return across > clip.left && across < clip.right && down > clip.top && down < clip.bottom
}

function joinBoxes(boxes: readonly Edges[], clip: Edges | undefined): Edges {
  return {
    left: Math.max(clip?.left ?? -Infinity, Math.min(...boxes.map(({ left }) => left))),
    right: Math.min(clip?.right ?? Infinity, Math.max(...boxes.map(({ right }) => right))),
    top: Math.min(...boxes.map(({ top }) => top)),
    bottom: Math.max(...boxes.map(({ bottom }) => bottom)),
  }
}

function listWords(): Words[] {
  const PAINTED = "[data-block='box'], [data-block='surface'], [data-block='track'], [data-block='row'], [data-part='rowtitle'], main"
  const LAYER = "[data-block='layer']"
  const edgesOf = ({ left, top, right, bottom }: DOMRect): Edges => ({ left, top, right, bottom })
  const hostOf = (element: Element): Element => (element.parentElement && getComputedStyle(element).display === 'inline' ? hostOf(element.parentElement) : element)
  const isShown = (element: Element): boolean => element.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && !element.closest('[data-spoken]') && getComputedStyle(element).color !== 'rgba(0, 0, 0, 0)'
  const clipOf = (element: Element | null): Edges | undefined => {
    if (!element || element.matches('main')) return undefined
    return getComputedStyle(element).overflowX === 'visible' ? clipOf(element.parentElement) : edgesOf(element.getBoundingClientRect())
  }
  const isCovered = (host: Element, { left, top, width, height }: DOMRect): boolean => {
    const above = document.elementFromPoint(left + width / 2, top + height / 2)
    if (!above || host.contains(above) || above.contains(host) || above.closest(LAYER) !== host.closest(LAYER)) return false
    return above.checkVisibility({ opacityProperty: true }) && getComputedStyle(host).pointerEvents !== 'none'
  }
  const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  const words = new Map<Element, Letter[]>()
  for (let node = texts.nextNode(); node; node = texts.nextNode()) {
    const text = node
    if (!text.parentElement || !isShown(text.parentElement)) continue
    const host = hostOf(text.parentElement)
    const range = document.createRange()
    const letters = [...(text.textContent ?? '')].map((letter, index) => {
      range.setStart(text, index)
      range.setEnd(text, index + 1)
      const box = range.getClientRects()[0]
      return box && box.width > 0 ? { text: letter, box: edgesOf(box), isCovered: isCovered(host, box) } : { text: letter, box: undefined, isCovered: false }
    })
    words.set(host, [...(words.get(host) ?? []), ...letters])
  }
  const layers = [...document.querySelectorAll(LAYER)]
  return [...words].map(([host, letters]) => ({
    name: `"${host.textContent?.trim().slice(0, 30)}" in ${(host.closest('[data-demo]') ?? document.querySelector('[data-demo]'))?.getAttribute('data-demo')}`,
    letters,
    clip: clipOf(host),
    layer: layers.findIndex((layer) => layer === host.closest(LAYER)),
    isInChosenColumns: host.closest("[data-columns][style*='repeat(']:not([style*='auto-fit'])") !== null,
    around: edgesOf((host.closest(PAINTED) ?? document.body).getBoundingClientRect()),
  }))
}

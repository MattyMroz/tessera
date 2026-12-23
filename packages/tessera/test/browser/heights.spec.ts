import { expect, test } from '@playwright/test'
import { DEMO_NAMES, pagesOf } from './demo-names'
import { openStill, SIZES } from './open'

const NAMES = DEMO_NAMES.filter((name) => !name.startsWith('blocks/'))
const CLOSE = 0.1

for (const name of NAMES) {
  test(`${name} keeps every line of text and every control at its height`, async ({ page }) => {
    const problems: string[] = []
    for (const demo of pagesOf(name)) {
      for (const size of SIZES) {
        await openStill(page, demo, { size })
        const found = await page.evaluate(judgeHeights, CLOSE)
        problems.push(...found.map((problem) => `${size}: ${problem}`))
      }
    }
    expect(problems).toEqual([])
  })
}

function judgeHeights(close: number): string[] {
  const read = (thing: Element): DOMRect => thing.getBoundingClientRect()
  const nameOf = (thing: Element): string => `"${thing.textContent?.trim().slice(0, 30)}"`
  const list = (selector: string): Element[] => [...document.querySelectorAll(selector)].filter((thing) => thing.checkVisibility())

  const texts = list("[data-block='text']:not([data-spoken], [data-typed])").filter((text) => getComputedStyle(text).display !== 'inline')
  const lines = texts.flatMap((text) => {
    const line = Number.parseFloat(getComputedStyle(text).lineHeight)
    const { height } = read(text)
    const isWhole = Math.abs(height - Math.round(height / line) * line) <= close
    return isWhole ? [] : [`the text ${nameOf(text)} is ${height.toFixed(2)} high, but its line is ${line}`]
  })
  const boxes = list("[data-block='box']:not([data-pressing])").flatMap((box) => {
    const cell = box.querySelector(":scope > [data-block='cell']")
    const rest = cell ? read(box).height - read(cell).height : 0
    return Math.abs(rest) <= close ? [] : [`the box ${nameOf(box)} is ${rest.toFixed(2)} higher than its cell`]
  })
  const tracks = list("[data-block='track']:not([data-wrap], [data-columns], [data-axis='column'])").flatMap((track) => {
    const tile = track.querySelector(":scope > [data-part='tiles'] > [data-block='box']")
    if (!tile) return []
    const [outer, inner] = [read(track), read(tile)]
    const above = inner.top - outer.top
    const below = outer.bottom - inner.bottom
    return Math.abs(above - below) <= close ? [] : [`the tiles of ${nameOf(track)} have ${above.toFixed(2)} above and ${below.toFixed(2)} below`]
  })
  return [...lines, ...boxes, ...tracks]
}

import { expect, test, type Page } from '@playwright/test'
import { ELEMENT_NAMES, pagesOf } from './demo-names'
import { open, SCREEN_SCALES, withScreenScale } from './open'
import { colorAt, takePicture, type Box, type Picture } from './picture'

type Thing = { readonly name: string; readonly box: Box }

const SEEN = 16 / 255
const FEW = 8
const PRESSED = "[data-press]:not(:disabled, [aria-disabled='true'], [data-disabled], [aria-busy='true'])"
const SAME_PAINT = `
  [data-block='cell'], [data-part='frame'] { background-color: transparent !important; transition-property: --none, scale !important }
  [data-look='solid'] > [data-block='cell'], [data-part='fill'] { background-color: gray !important }
  [data-part='fill'], [data-part='sign'] { transition: none !important }
`

for (const name of ELEMENT_NAMES) {
  for (const scale of SCREEN_SCALES) {
    test(`${name} does not jump when a press begins on a screen of ${scale * 100}%`, async ({ browserName, baseURL }) => {
      test.skip(browserName !== 'chromium', 'only Chromium takes the real scale of a screen')
      await withScreenScale(scale, baseURL ?? '', async (page) => {
        const problems: string[] = []
        for (const demo of pagesOf(name)) problems.push(...(await findJumps(page, demo, scale)))
        expect(problems).toEqual([])
      })
    })
  }
}

async function findJumps(page: Page, demo: string, scale: number): Promise<string[]> {
  await open(page, demo)
  await page.addStyleTag({ content: SAME_PAINT })
  await page.evaluate(holdMotion)
  const still = await takePicture(page)
  const things = await page.locator(PRESSED).evaluateAll(startPresses)
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  const first = await takePicture(page)
  return things.flatMap(({ name, box }) => {
    const changed = countChanged(still, first, box, scale)
    return changed <= FEW ? [] : [`${name} changes in ${changed} pixels before it bends`]
  })
}

function countChanged(still: Picture, first: Picture, { x, y, width, height }: Box, scale: number): number {
  let changed = 0
  for (let row = Math.floor(y * scale); row < Math.ceil((y + height) * scale); row += 1) {
    for (let column = Math.floor(x * scale); column < Math.ceil((x + width) * scale); column += 1) {
      const after = colorAt(first, column, row)
      if (colorAt(still, column, row).some((channel, index) => Math.abs(channel - (after[index] ?? 0)) > SEEN)) changed += 1
    }
  }
  return changed
}

function startPresses(things: readonly Element[]): Thing[] {
  for (const thing of things) thing.setAttribute('data-pressing', '')
  for (const animation of document.getAnimations()) {
    if (!(animation instanceof CSSTransition) || animation.transitionProperty !== 'scale') continue
    animation.pause()
    animation.currentTime = 0
  }
  return things.map((thing) => {
    const { x, y, width, height } = thing.getBoundingClientRect()
    const example = (thing.closest('[data-demo]') ?? document.querySelector('[data-demo]'))?.getAttribute('data-demo')
    const words = thing.getAttribute('aria-label') ?? (thing.closest('label') ?? thing).textContent?.trim().slice(0, 30)
    return { name: `"${words}" in ${example}`, box: { x: x + scrollX, y: y + scrollY, width, height } }
  })
}

async function holdMotion(): Promise<void> {
  for (const animation of document.getAnimations()) {
    if (animation.timeline !== document.timeline) continue
    animation.pause()
    animation.currentTime = 0
  }
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

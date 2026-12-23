import type { Locator, Page } from '@playwright/test'

export type Drawn = { readonly x: number; readonly y: number; readonly width: number; readonly height: number }

export async function freezeAt(page: Page, time: number): Promise<number> {
  return page.evaluate((moment) => {
    const runs = document.getAnimations().filter(({ timeline }) => timeline === document.timeline)
    for (const run of runs) {
      run.pause()
      run.currentTime = moment
    }
    return runs.length
  }, time)
}

export async function finishAll(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const runs = document.getAnimations().filter(({ timeline }) => timeline === document.timeline)
    for (const run of runs) {
      if (run.effect?.getComputedTiming().endTime === Infinity) run.cancel()
      else run.finish()
    }
    for (let frame = 0; frame < 3; frame += 1) await new Promise((resolve) => requestAnimationFrame(resolve))
  })
}

export async function readPill(pill: Locator): Promise<Drawn & { readonly opacity: number; readonly flying: boolean }> {
  return pill.evaluate((element) => {
    const [frame, fill] = ['frame', 'fill'].map((part) => element.querySelector(`[data-part='${part}']`)?.getBoundingClientRect())
    if (!frame || !fill) throw new Error('No pill')
    const [x, y] = [Math.max(frame.left, fill.left), Math.max(frame.top, fill.top)]
    const size = { width: Math.min(frame.right, fill.right) - x, height: Math.min(frame.bottom, fill.bottom) - y }
    return { x, y, ...size, opacity: Number(getComputedStyle(element).opacity), flying: element.hasAttribute('data-flying') }
  })
}

export async function readBox(thing: Locator): Promise<Drawn> {
  return thing.evaluate((element) => {
    const { left, top, width, height } = element.getBoundingClientRect()
    return { x: left, y: top, width, height }
  })
}

export function measureGap(first: Drawn, second: Drawn): number {
  return Math.max(...(['x', 'y', 'width', 'height'] as const).map((side) => Math.abs(first[side] - second[side])))
}

export async function listMarks(page: Page): Promise<readonly string[]> {
  return page.evaluate(() =>
    [...document.querySelectorAll('[data-flown], [data-flying], [data-covered], [data-lit]')].flatMap((element) =>
      ['data-flown', 'data-flying', 'data-covered', 'data-lit']
        .filter((mark) => element.hasAttribute(mark))
        .map((mark) => `${mark}${element.getAttribute(mark) ? `=${element.getAttribute(mark)}` : ''} on ${element.textContent?.trim() || element.getAttribute('data-look')}`),
    ),
  )
}

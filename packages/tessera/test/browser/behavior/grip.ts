import type { Locator, Page } from '@playwright/test'

type Spot = { readonly x: number; readonly y: number }

export function findSlider(page: Page, name: string): Locator {
  return page.getByRole('slider', { name, exact: true })
}

export async function settle(page: Page): Promise<void> {
  await page.evaluate(async () => {
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    const ending = document.getAnimations().filter(({ effect }) => effect?.getComputedTiming().endTime !== Infinity)
    await Promise.allSettled(ending.map(({ finished }) => finished))
  })
}

export async function lineOf(slider: Locator): Promise<Spot> {
  return slider.evaluate((element) => {
    const line = element.querySelector("[data-part='line']") ?? element.parentElement?.querySelector("[data-part='line']")
    const { left, top, width, height } = (line ?? element).getBoundingClientRect()
    return { x: left + width / 2, y: top + height / 2 }
  })
}

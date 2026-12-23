import { expect, test, type Page } from '@playwright/test'
import { open } from './open'

const NEXT = { name: 'Next' }

async function stopAfterNext(page: Page): Promise<void> {
  await page.getByRole('button', NEXT).evaluate(async (button) => {
    if (button instanceof HTMLElement) button.click()
    await new Promise((resolve) => requestAnimationFrame(resolve))
    for (const animation of document.getAnimations()) animation.pause()
  })
}

test('the words that leave are the ones that stood there last', async ({ page }) => {
  await open(page, 'swaps/Words')
  const words = page.locator('[data-outer]')
  await page.getByRole('button', NEXT).click()
  await expect(words).toHaveText('5 pages')
  await stopAfterNext(page)
  await expect(words.locator("[data-part='gone']")).toHaveText('5 pages')
  await expect(words.locator("[data-part='shown']")).toHaveText('All read')
})

test('words inside that are ready do not cut the way of the words around them', async ({ page }) => {
  await open(page, 'swaps/Words')
  await page.getByRole('button', NEXT).click()
  await stopAfterNext(page)
  const around = page.locator('[data-nest]')
  await around.locator("[data-block='swap'] > [data-part='shown']").last().dispatchEvent('animationend', { bubbles: true })
  await expect(around.locator("> [data-part='gone']")).toHaveCount(1)
  await around.locator("> [data-part='shown']").dispatchEvent('animationend', { bubbles: true })
  await expect(around.locator("> [data-part='gone']")).toHaveCount(0)
})

test('the same words twice among the longest ones are no mistake', async ({ page }) => {
  const said: string[] = []
  page.on('console', (message) => message.type() === 'error' && said.push(message.text()))
  await open(page, 'swaps/Words')
  expect(said).toEqual([])
})

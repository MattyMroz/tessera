import { expect, test, type Locator } from '@playwright/test'
import { open } from '../../../test/browser/open'

function readGround(card: Locator): Promise<string> {
  return card.locator("[data-part='fill']").evaluate((fill) => getComputedStyle(fill).backgroundColor)
}

test('card that is a link goes where it points and one that is a button runs once for every press', async ({ page }) => {
  await open(page, 'card/Pressed')
  await page.getByRole('link', { name: 'Chapter 12' }).click()
  await expect(page).toHaveURL(/#chapter-12$/)
  const button = page.getByRole('button', { name: 'Surprise me' })
  await button.click()
  await button.press('Enter')
  await button.press('Space')
  await expect(button).toContainText('3 so far')
  await expect(page.getByRole('button', { name: 'Chapter 13' })).toBeDisabled()
})

test('card that is one thing to press has our ring and answers the pointer in steps', async ({ page }) => {
  await open(page, 'card/Pressed', { motion: 'off' })
  const card = page.getByRole('button', { name: 'Surprise me' })
  await card.focus()
  await page.keyboard.press('Shift')
  await expect(card).toHaveCSS('outline', /^2px solid/)
  const grounds = [await readGround(card)]
  await card.hover()
  grounds.push(await readGround(card))
  await page.mouse.down()
  await expect(card).toHaveAttribute('data-pressing')
  grounds.push(await readGround(card))
  await page.mouse.up()
  expect(new Set(grounds).size).toBe(3)
})

test('card holds words with a number in them the same as a plain sentence', async ({ page }) => {
  await open(page, 'given/Words')
  const cards = ['sentence', 'number'].map((name) => page.locator(`[data-given='${name}']`))
  const boxes = await Promise.all(cards.map((card) => card.boundingBox()))
  expect(boxes[1]?.height).toBe(boxes[0]?.height)
  for (const card of cards) await expect(card.locator('p')).toHaveText('3 words')
})

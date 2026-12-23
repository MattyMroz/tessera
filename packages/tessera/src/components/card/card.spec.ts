import { expect, test } from '@playwright/test'
import { open } from '../../../test/browser/open'

test('card holds words with a number in them the same as a plain sentence', async ({ page }) => {
  await open(page, 'given/Words')
  const cards = ['sentence', 'number'].map((name) => page.locator(`[data-given='${name}']`))
  const boxes = await Promise.all(cards.map((card) => card.boundingBox()))
  expect(boxes[1]?.height).toBe(boxes[0]?.height)
  for (const card of cards) await expect(card.locator('p')).toHaveText('3 words')
})

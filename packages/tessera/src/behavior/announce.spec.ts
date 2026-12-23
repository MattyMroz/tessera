import { expect, test, type Page } from '@playwright/test'
import { openScene } from '../../test/browser/behavior/open-scene'

async function press(page: Page, name: string): Promise<void> {
  await page.getByRole('button', { name, exact: true }).click()
}

async function hearNews(page: Page): Promise<() => Promise<readonly string[]>> {
  const news = await page.evaluateHandle(() => {
    const heard: string[] = []
    const place = document.querySelector('[data-voice]')
    new MutationObserver((changes) => {
      for (const { target, addedNodes } of changes) {
        const urgency = target instanceof Element ? target.getAttribute('aria-live') : null
        for (const node of addedNodes) heard.push(`${urgency}: ${node.textContent}`)
      }
    }).observe(place ?? document, { childList: true, subtree: true })
    return heard
  })
  return () => news.jsonValue()
}

test('a repeated sentence is new to a screen reader every time and leaves the page after its stay', async ({ page }) => {
  await page.clock.install()
  await openScene(page, 'announce')
  const readNews = await hearNews(page)
  await press(page, 'Save')
  await page.clock.runFor(3000)
  await press(page, 'Save')
  expect(await readNews()).toEqual(['polite: Saved', 'polite: Saved'])
  await expect(page.locator('[aria-live="polite"] p')).toHaveCount(2)
  await page.clock.runFor(2100)
  await expect(page.locator('[aria-live="polite"] p')).toHaveCount(1)
  await page.clock.runFor(3000)
  await expect(page.locator('[aria-live="polite"] p')).toHaveCount(0)
})

test('two sentences of one moment are both said, in their order', async ({ page }) => {
  await openScene(page, 'announce')
  await press(page, 'Remove')
  await expect(page.locator('[aria-live="polite"] p')).toHaveText(['Row removed', '2 rows left'])
})

test('an urgent sentence has its own region, so it can interrupt', async ({ page }) => {
  await openScene(page, 'announce')
  const readNews = await hearNews(page)
  await press(page, 'Save')
  await press(page, 'Disconnect')
  expect(await readNews()).toEqual(['polite: Saved', 'assertive: No connection'])
})

test('a modal window hides the page from a screen reader but not the voice', async ({ page }) => {
  await openScene(page, 'announce')
  await press(page, 'Open')
  await press(page, 'Move')
  const region = page.locator('[aria-live="polite"]')
  await expect(region.locator('p')).toHaveText(['Moved'])
  const isHidden = (element: Element): boolean => element.closest('[aria-hidden="true"], [inert]') !== null
  expect(await region.evaluate(isHidden)).toBe(false)
  expect(await page.locator('main').evaluate(isHidden)).toBe(true)
})

test('a sentence that nobody can say is an error and not a silence', async ({ page }) => {
  await openScene(page, 'announce')
  await press(page, 'Silence')
  await expect(page.locator('[aria-live]')).toHaveCount(0)
  const failure = page.waitForEvent('pageerror')
  await press(page, 'Save')
  expect((await failure).message).toContain('Nobody can say "Saved"')
})

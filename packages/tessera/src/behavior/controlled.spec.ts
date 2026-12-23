import { expect, test, type Locator, type Page } from '@playwright/test'
import { openScene } from '../../test/browser/behavior/open-scene'

async function readLog(page: Page): Promise<readonly string[]> {
  return page.locator('#log li').allTextContents()
}

function button(chooser: Locator, name: string): Locator {
  return chooser.getByRole('button', { name, exact: true })
}

test('a value of its own starts from the initial one, changes and tells about it once', async ({ page }) => {
  await openScene(page, 'value')
  const own = page.locator('#own')
  await expect(own.locator('output')).toHaveText('a')
  await button(own, 'b').click()
  await button(own, 'b').click()
  await expect(own.locator('output')).toHaveText('b')
  expect(await readLog(page)).toEqual(['own b'])
})

test('a value led from outside shows what the outside gives', async ({ page }) => {
  await openScene(page, 'value')
  const led = page.locator('#led')
  await expect(led.locator('output')).toHaveText('b')
  await button(led, 'c').click()
  await expect(led.locator('output')).toHaveText('c')
  expect(await readLog(page)).toEqual(['led c'])
})

test('a change refused outside is not shown and every next try is told again', async ({ page }) => {
  await openScene(page, 'value')
  const refused = page.locator('#refused')
  await button(refused, 'c').click()
  await button(refused, 'c').click()
  await expect(refused.locator('output')).toHaveText('b')
  expect(await readLog(page)).toEqual(['refused c', 'refused c'])
})

for (const name of ['own', 'led']) {
  test(`two changes before the next render of the ${name} value end on the last one`, async ({ page }) => {
    await openScene(page, 'value')
    const chooser = page.locator(`#${name}`)
    const before = await chooser.locator('output').textContent()
    await button(chooser, 'twice').click()
    expect(await readLog(page)).toEqual([`${name} c`, `${name} ${before}`])
    await expect(chooser.locator('output')).toHaveText(before ?? '')
  })
}

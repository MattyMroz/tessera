import { expect, test, type Page } from '@playwright/test'
import { openScene } from '../../../test/browser/behavior/open-scene'

async function readLog(page: Page): Promise<readonly string[]> {
  return page.locator('#log li').allTextContents()
}

async function openWithMod(page: Page): Promise<'Meta' | 'Control'> {
  await openScene(page, 'hotkey')
  return (await page.locator('#system').textContent()) === 'mac' ? 'Meta' : 'Control'
}

test('a shortcut is heard once however long it is held, with the newest answer of its owner', async ({ page }) => {
  const mod = await openWithMod(page)
  await page.keyboard.down(mod)
  for (let turn = 0; turn < 4; turn += 1) await page.keyboard.down('k')
  await page.keyboard.up('k')
  expect(await readLog(page)).toEqual(['page 1'])
  await page.keyboard.press('k')
  await page.keyboard.up(mod)
  await page.keyboard.press('k')
  expect(await readLog(page)).toEqual(['page 1', 'page 2'])
})

test('plain keys belong to a text field and the rest works there too', async ({ page }) => {
  const mod = await openWithMod(page)
  await page.locator('#text').focus()
  await page.keyboard.press('/')
  await expect(page.locator('#text')).toHaveValue('/')
  await page.locator('#rich').focus()
  await page.keyboard.press('/')
  await expect(page.locator('#rich')).toHaveText('/')
  expect(await readLog(page)).toEqual([])
  await page.keyboard.press('F2')
  await page.keyboard.press(`${mod}+k`)
  await page.locator('#open').focus()
  await page.keyboard.press('/')
  expect(await readLog(page)).toEqual(['rename 1', 'page 2', 'slash 3'])
})

test('of two owners of one shortcut the later one hears it and gives it back', async ({ page }) => {
  const mod = await openWithMod(page)
  await page.locator('#open').click()
  await page.keyboard.press(`${mod}+k`)
  await page.locator('#open').click()
  await page.keyboard.press(`${mod}+k`)
  expect(await readLog(page)).toEqual(['dialog 1', 'page 2'])
})

test('a press that the focused thing used is not heard', async ({ page }) => {
  await openWithMod(page)
  await page.locator('#handles').focus()
  await page.keyboard.press('F2')
  await page.keyboard.press('/')
  expect(await readLog(page)).toEqual([])
})

test('a changed shortcut leaves the old one free and none at all hears nothing', async ({ page }) => {
  await openWithMod(page)
  await page.keyboard.press('Alt+j')
  await page.locator('#rebind').click()
  await page.keyboard.press('Alt+j')
  await page.keyboard.press('Alt+u')
  await page.locator('#unbind').click()
  await page.keyboard.press('Alt+u')
  expect(await readLog(page)).toEqual(['jump 1', 'jump 2'])
})

test('a letter written with Alt Gr or under composition is no shortcut', async ({ page }) => {
  await openWithMod(page)
  test.skip((await page.locator('#system').textContent()) === 'mac', 'a Mac has no Alt Gr')
  await page.evaluate(() => {
    const press = { altKey: true, code: 'KeyJ', bubbles: true, cancelable: true }
    document.body.dispatchEvent(new KeyboardEvent('keydown', { ...press, key: 'ĵ', modifierAltGraph: true }))
    document.body.dispatchEvent(new KeyboardEvent('keydown', { ...press, key: 'j', isComposing: true }))
  })
  expect(await readLog(page)).toEqual([])
  await page.keyboard.press('Alt+j')
  expect(await readLog(page)).toEqual(['jump 1'])
})

test('the browser gets every key but the heard ones', async ({ page }) => {
  await openWithMod(page)
  const taken = await page.evaluateHandle(() => {
    const keys: string[] = []
    window.addEventListener('keydown', ({ key, defaultPrevented }) => defaultPrevented && keys.push(key))
    return keys
  })
  for (const key of ['F2', 'x', '/']) await page.keyboard.press(key)
  expect(await taken.jsonValue()).toEqual(['F2', '/'])
})

test('a recorded shortcut is written for every system, shown for this one and compared with the taken ones', async ({ page }) => {
  const mod = await openWithMod(page)
  const [recorder, caps] = [page.locator('#recorder'), page.locator('kbd')]
  await recorder.focus()
  await page.keyboard.press(`${mod}+Shift+ArrowUp`)
  await expect(recorder).toHaveValue('Mod+Shift+ArrowUp')
  await expect(page.locator('#taken')).toHaveText('free')
  await expect(caps).toHaveText(mod === 'Meta' ? '⇧ ⌘ ↑' : 'Ctrl Shift ↑')
  await expect(caps).toHaveAttribute('aria-label', mod === 'Meta' ? 'Shift Command Arrow Up' : 'Control Shift Arrow Up')
  await expect(caps).toHaveAttribute('aria-keyshortcuts', mod === 'Meta' ? 'Shift+Meta+ArrowUp' : 'Control+Shift+ArrowUp')
  await page.keyboard.press(`${mod}+k`)
  await expect(recorder).toHaveValue('Mod+K')
  await expect(page.locator('#taken')).toHaveText('taken')
  expect(await readLog(page)).toEqual([])
})

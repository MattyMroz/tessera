import { expect, test, type Page } from '@playwright/test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { addressOf, open, waitForStage } from '../../test/browser/open'
import { THEME, type Choices } from './choices'
import { ThemeScript } from './theme-script'

const SCRIPT = /<script data-tessera.*?<\/script>/
const FRAMES = 4

function press(page: Page, name: string): Promise<void> {
  return page.getByRole('button', { name, exact: true }).click()
}

function pick(page: Page, name: string): Promise<void> {
  return page.getByRole('radio', { name, exact: true }).click()
}

async function expectLook(page: Page, look: Choices): Promise<void> {
  for (const [axis, value] of Object.entries(look)) await expect(page.locator('html')).toHaveAttribute(`data-${axis}`, String(value))
}

async function reload(page: Page): Promise<void> {
  await page.reload()
  await waitForStage(page)
}


test('the choice of a person wins over the app, the app over the default, and the page says what is seen', async ({ page }) => {
  await open(page, 'themes/App')
  await expectLook(page, { mode: 'dark', accent: 'blue', size: 'lg', corners: 'full', motion: 'on', platform: 'app' })
  await expect(page.getByText('dark blue full lg on app')).toBeVisible()
  await expect(page.getByText('Seen dark')).toBeVisible()
  await pick(page, 'System')
  await expectLook(page, { mode: 'light', accent: 'blue' })
  await expect(page.getByText('system blue full lg on app')).toBeVisible()
  await expect(page.getByText('Seen light')).toBeVisible()
  await reload(page)
  await expect(page.getByRole('radio', { name: 'System' })).toBeChecked()
  await expectLook(page, { mode: 'light', accent: 'blue' })
  await page.emulateMedia({ colorScheme: 'dark' })
  await expectLook(page, { mode: 'dark' })
  await expect(page.getByText('Seen dark')).toBeVisible()
})

test('a change in the app repaints what nobody has chosen', async ({ page }) => {
  await open(page, 'themes/App')
  await press(page, 'Change the app')
  await expectLook(page, { mode: 'light', accent: 'rose' })
  await expect(page.getByText('light rose full lg on app')).toBeVisible()
  await pick(page, 'Dark')
  await press(page, 'Change the app')
  await expectLook(page, { mode: 'dark', accent: 'blue' })
  await press(page, 'Change the app')
  await expectLook(page, { mode: 'dark', accent: 'rose' })
  await press(page, 'Forget')
  await expectLook(page, { mode: 'light', accent: 'rose' })
})

test('an own color stays after a reload and goes when it is forgotten', async ({ page }) => {
  const readOwn = (): Promise<string> => page.evaluate((name) => document.documentElement.style.getPropertyValue(name), THEME.ownAccent.variable)
  await open(page, 'themes/App')
  await press(page, 'Choose a look')
  await reload(page)
  await expectLook(page, { mode: 'dark', corners: 'sm' })
  await expect(page.locator('html')).toHaveAttribute('data-accent', THEME.ownAccent.name)
  expect(await readOwn()).toBe('#0a7d55')
  await press(page, 'Forget')
  await expectLook(page, { accent: 'blue', corners: 'sm' })
  expect(await readOwn()).toBe('')
})

test('without the script a page written in another mode gets the look of the app before anything measures it', async ({ page }) => {
  await page.route('/?**', async (route) => {
    const response = await route.fetch()
    await route.fulfill({ response, body: (await response.text()).replace(SCRIPT, '').replace('<html', '<html data-mode="light"') })
  })
  await open(page, 'themes/App')
  await expect(page.getByText('Measured in lg')).toBeVisible()
  await expectLook(page, { mode: 'dark', accent: 'blue' })
  await pick(page, 'Light')
  await expectLook(page, { mode: 'light', accent: 'blue' })
})

test('the script alone paints the page, and Tessera keeps what the script was given', async ({ page }) => {
  await open(page, 'themes/Page', { mode: 'dark', accent: 'teal', size: 'xl' })
  await expect(page.getByText('dark teal full xl on app')).toBeVisible()
  await press(page, 'Choose a look')
  await page.route('/main.js', (route) => route.abort())
  await page.reload()
  await expect(page.locator('#root > *')).toHaveCount(0)
  await expectLook(page, { mode: 'dark', corners: 'sm', size: 'xl', motion: 'on', platform: 'app' })
  await expect(page.locator('html')).toHaveAttribute('data-accent', THEME.ownAccent.name)
})

test('a document that React had to draw anew gets its look back', async ({ page }) => {
  await open(page, 'themes/Recovered', { size: 'lg' })
  await expectLook(page, { mode: 'dark', accent: 'blue', size: 'lg', corners: 'full' })
})

test('a strict content policy lets the script run by its nonce', async ({ page }) => {
  const script = renderToStaticMarkup(createElement(ThemeScript, { nonce: 'only-this', mode: 'dark', size: 'sm' }))
  await page.route('/strict', (route) =>
    route.fulfill({ contentType: 'text/html', headers: { 'content-security-policy': "script-src 'nonce-only-this'" }, body: `<!doctype html><html><head>${script}</head><body></body></html>` }),
  )
  await page.goto('/strict')
  await expectLook(page, { mode: 'dark', size: 'sm' })
})

test('a page from the server takes the saved choice over without a complaint', async ({ page }) => {
  const problems: string[] = []
  page.on('pageerror', (error) => problems.push(String(error)))
  page.on('console', (message) => message.type() === 'error' && problems.push(message.text()))
  await page.addInitScript(([key, saved]) => localStorage.setItem(key, saved), [THEME.storageKey, JSON.stringify({ mode: 'dark', accent: 'lime' })] as const)
  await page.goto(`${addressOf('tessera/Preview', { size: 'lg' })}&server`)
  await waitForStage(page, problems)
  await expect(page.getByRole('radio', { name: 'Dark' })).toBeChecked()
  await expectLook(page, { mode: 'dark', accent: 'lime', size: 'lg' })
  expect(problems).toEqual([])
})

test('a choice in one tab reaches the other, and the rest of the storage touches nothing', async ({ page, context }) => {
  const other = await context.newPage()
  for (const tab of [page, other]) await open(tab, 'themes/Page')
  await pick(other, 'Dark')
  await expectLook(page, { mode: 'dark' })
  await expect(page.getByText('Seen dark')).toBeVisible()
  await expect(page.locator('html')).not.toHaveAttribute(THEME.holdAttribute)
  const changes = page.evaluate(async () => {
    const seen = new MutationObserver(() => undefined)
    seen.observe(document.documentElement, { attributes: true })
    await new Promise((resolve) => addEventListener('storage', resolve, { once: true }))
    return seen.takeRecords().length
  })
  await expect(async () => {
    await other.evaluate(() => localStorage.setItem('draft', String(Math.random())))
    expect(await Promise.race([changes, page.waitForTimeout(50)])).toBe(0)
  }).toPass()
})

test('a change of the theme starts no motion', async ({ page }) => {
  await open(page, 'themes/Page', { mode: 'system' })
  await page.evaluate((frames) => {
    const count = async (): Promise<void> => {
      let running = 0
      for (let frame = 0; frame < frames; frame += 1) {
        await new Promise((resolve) => requestAnimationFrame(resolve))
        running += document.getAnimations().filter(({ timeline }) => timeline === document.timeline).length
      }
      document.title = `${running} running`
    }
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => void count())
  }, FRAMES)
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(page).toHaveTitle('0 running')
  await expectLook(page, { mode: 'dark' })
  await expect(page.locator('html')).not.toHaveAttribute(THEME.holdAttribute)
})

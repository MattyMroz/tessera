import { expect, test } from '@playwright/test'
import { open } from '../../../test/browser/open'

test('switch moves from a click on its words, from Space and from Enter', async ({ page }) => {
  await open(page, 'switch/Preview')
  const quiet = page.getByRole('switch', { name: 'Quiet hours' })
  await page.getByText('Quiet hours').click()
  await expect(quiet).not.toBeChecked()
  await expect(page.getByText('Everything rings.')).toBeVisible()
  await quiet.focus()
  await page.keyboard.press('Space')
  await expect(quiet).toBeChecked()
  await page.keyboard.press('Enter')
  await expect(quiet).not.toBeChecked()
})

test('switch fades its track while the thumb moves', async ({ page }) => {
  await open(page, 'switch/InRow')
  const sound = page.getByRole('switch', { name: 'Sound' })
  const fading = await sound.evaluate(async (track) => {
    if (track instanceof HTMLElement) track.click()
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    return track.querySelector("[data-part='fill']")?.getAnimations().length
  })
  expect(fading).toBeGreaterThan(0)
})

test('switch casts no shadow from its thumb when it is on', async ({ page }) => {
  await open(page, 'switch/Extremes')
  const thumbOf = (name: string) => page.getByRole('switch', { name, exact: true }).locator("[data-part='seat'][data-chosen]")
  await expect(thumbOf('On without words')).toHaveCSS('box-shadow', 'none')
  await expect(thumbOf('Without words')).not.toHaveCSS('box-shadow', 'none')
})

test('switch keeps the thumb as far from its end as from the top and the bottom', async ({ page }) => {
  await open(page, 'switch/Extremes')
  for (const [name, side] of [
    ['Without words', 'start'],
    ['On without words', 'end'],
  ] as const) {
    const track = page.getByRole('switch', { name, exact: true })
    const [outer, thumb] = [await track.boundingBox(), await track.locator("[data-part='seat'][data-chosen]").boundingBox()]
    if (!outer || !thumb) throw new Error('The switch has no thumb')
    const above = thumb.y - outer.y
    const beside = side === 'start' ? thumb.x - outer.x : outer.x + outer.width - thumb.x - thumb.width
    expect([outer.height - thumb.height - above, beside]).toEqual([above, above])
  }
})

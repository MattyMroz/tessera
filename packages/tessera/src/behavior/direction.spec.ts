import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../test/browser/open'
import { readPixels, readTip } from '../../test/browser/picture'

const PLACES = [
  { name: 'a page', demo: 'Whole', turns: false },
  { name: 'a group with its own direction', demo: 'InGroup', turns: true },
  { name: 'a card with its own direction', demo: 'InCard', turns: true },
] as const

const PLAIN = { name: 'a plain box with its own direction', demo: 'InBox', turns: true } as const

const LINE = "[role='slider'] [data-slot='grip'] [data-part='line']"
const DOT = "[role='img'] [data-part='dot']"
const FILL = "[role='progressbar'] [data-part='fill']"
const AWAY = { x: 2, y: 2 }

type Box = { readonly x: number; readonly y: number; readonly width: number; readonly height: number }

async function boxOf(thing: Locator): Promise<Box> {
  const box = await thing.boundingBox()
  if (!box) throw new Error('Nothing to measure')
  return box
}

async function middleOf(thing: Locator): Promise<number> {
  const { x, width } = await boxOf(thing)
  return x + width / 2
}

function button(page: Page, name: string): Locator {
  return page.getByRole('button', { name, exact: true })
}

for (const dir of ['ltr', 'rtl'] as const) {
  const other = dir === 'rtl' ? 'ltr' : 'rtl'

  for (const { name, demo, turns } of PLACES) {
    const own = turns ? other : dir
    const [ahead, back] = own === 'rtl' ? (['ArrowLeft', 'ArrowRight'] as const) : (['ArrowRight', 'ArrowLeft'] as const)

    test(`in ${name} on a page in ${dir} an arrow goes where it points`, async ({ page }) => {
      await open(page, `directions/${demo}`, { dir })
      const tile = (label: string): Locator => page.getByRole('radio', { name: label })
      for (const [key, sign] of [
        ['ArrowRight', 1],
        ['ArrowLeft', -1],
      ] as const) {
        await tile('Middle').click()
        const before = await middleOf(tile('Middle'))
        await page.keyboard.press(key)
        await expect(tile('Middle')).not.toBeChecked()
        expect(Math.sign((await middleOf(page.getByRole('radio', { checked: true }))) - before), key).toBe(sign)
      }
    })

    test(`in ${name} on a page in ${dir} a submenu opens ahead with the arrow that points to it`, async ({ page }) => {
      await open(page, `directions/${demo}`, { dir })
      await button(page, 'Menu').press('Enter')
      await expect(page.getByRole('menuitem', { name: 'More' })).toBeFocused()
      await expect.poll(() => readTip(page, page.getByRole('menuitem', { name: 'More' }).locator('svg'))).toBe(own === 'rtl' ? 'left' : 'right')
      await page.keyboard.press(back)
      await expect(page.getByRole('menu')).toHaveCount(1)
      await page.keyboard.press(ahead)
      await expect(page.getByRole('menu')).toHaveCount(2)
      const [from, to] = [await middleOf(page.getByRole('menuitem', { name: 'More' })), await middleOf(page.getByRole('menuitem', { name: 'Inside' }))]
      expect(Math.sign(to - from)).toBe(own === 'rtl' ? -1 : 1)
      await expect(page.getByRole('menuitem', { name: 'Inside' })).toBeFocused()
      await page.keyboard.press(back)
      await expect(page.getByRole('menu')).toHaveCount(1)
    })

    test(`what opens in ${name} on a page in ${dir} has its direction`, async ({ page }) => {
      await open(page, `directions/${demo}`, { dir })
      for (const [trigger, role] of [
        [button(page, 'Menu'), 'menu'],
        [button(page, 'Dialog'), 'dialog'],
        [page.getByRole('combobox'), 'listbox'],
      ] as const) {
        await trigger.click()
        await expect(page.getByRole(role)).toHaveCSS('direction', own)
        await page.keyboard.press('Escape')
        await expect(page.getByRole(role)).toHaveCount(0)
      }
      await button(page, 'Bell').hover()
      await expect(page.getByRole('tooltip')).toHaveCSS('direction', own)
    })
  }

  for (const { name, demo, turns } of [...PLACES, PLAIN]) {
    const isMirrored = (turns ? other : dir) === 'rtl'

    test(`in ${name} on a page in ${dir} a slider stands under the pointer and progress grows ahead`, async ({ page }) => {
      await open(page, `directions/${demo}`, { dir, motion: 'off' })
      const track = await boxOf(page.getByRole('slider'))
      for (const share of [0.2, 0.7]) {
        await page.mouse.click(track.x + track.width * share, track.y + track.height / 2)
        expect(Math.abs((await middleOf(page.locator(LINE))) - track.x - track.width * share)).toBeLessThan(track.width / 100)
      }
      const [rail, fill] = [await boxOf(page.locator(FILL).locator('..')), await boxOf(page.locator(FILL))]
      const done = isMirrored ? rail.x + rail.width - fill.x : fill.x + fill.width - rail.x
      expect(done / rail.width).toBeCloseTo(0.25, 1)
    })

    test(`in ${name} on a page in ${dir} the cut of an avatar has the middle of its sign`, async ({ page }) => {
      await open(page, `directions/${demo}`, { dir })
      await page.mouse.move(AWAY.x, AWAY.y)
      const { x, y, width, height } = await boxOf(page.locator(DOT))
      const [middle, row, reach] = [x + width / 2, y + height / 2, width / 2 + 1]
      const around = [
        { x: middle + (isMirrored ? reach : -reach), y: row },
        { x: middle, y: row - reach },
      ]
      const face = await boxOf(page.getByRole('img', { name: 'Ada Lovelace online' }))
      const [ground, ...cut] = await readPixels(page, [{ x: face.x - 3, y: face.y + face.height / 2 }, ...around])
      for (const color of cut) expect(color).toEqual(ground)
    })
  }
}

test('a page that turns round takes the keys and the open layers with it', async ({ page }) => {
  await open(page, 'directions/Whole')
  await page.evaluate(() => document.documentElement.setAttribute('dir', 'rtl'))
  await page.getByRole('radio', { name: 'Middle' }).click()
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByRole('radio', { name: 'Last' })).toBeChecked()
  await button(page, 'Menu').click()
  await expect(page.getByRole('menu')).toHaveCSS('direction', 'rtl')
  await page.evaluate(() => {
    document.documentElement.setAttribute('dir', 'ltr')
    document.body.setAttribute('dir', 'rtl')
  })
  await expect(page.getByRole('menu')).toHaveCSS('direction', 'rtl')
})

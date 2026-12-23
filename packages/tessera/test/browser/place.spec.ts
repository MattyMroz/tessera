import { expect, test, type Page } from '@playwright/test'
import { readSpecification } from '../specification'
import { readContract } from './number-claims'
import { CORNERS, MODES, open, SIZES, type Axes } from './open'
import { judgeGround, pickSolids, readGrounds } from './place-grounds'
import { judgeLevels, readLevelRows, type LevelRow } from './place-levels'

const SOLIDS = pickSolids(readContract(readSpecification()).claims)
const DEPTHS = [1, 2, 3, 4]

const GROUNDS = [
  'page',
  'page > card',
  'page > card > fill',
  'page > card > fill > fill',
  'page > card > fill > fill > fill',
  'page > card > fill > fill > fill > canvas',
  'page > card > fill > fill > fill > tile',
  'page > card > fill > fill > fill > popup',
  'page > card > fill > fill > fill > popup > fill',
  'page > card > fill > fill > fill > window',
]

test.use({ deviceScaleFactor: 1 })

for (const corners of CORNERS) {
  for (const mode of MODES) {
    const choices = { corners, mode }

    test(`pillars/fit gives every level its size, corner and side with ${corners} corners in ${mode}`, async ({ page }) => {
      const problems: string[] = []
      for (const size of SIZES) {
        const rows = await readPageLevels(page, { ...choices, size })
        expect(rows.map(({ levels }) => levels.length)).toEqual(DEPTHS)
        problems.push(...rows.flatMap(judgeLevels).map((problem) => `${size}, ${problem}`))
      }
      expect([...new Set(problems)]).toEqual([])
    })

    test(`pillars/fit starts the levels again in a container with ${corners} corners in ${mode}`, async ({ page }) => {
      const small = await readPageLevels(page, { ...choices, size: 'sm' })
      const large = await readPageLevels(page, { ...choices, size: 'lg' })
      const rounded = await readPageLevels(page, { mode, corners: 'md', size: 'sm' })
      await open(page, 'pillars/fit/Containers', { ...choices, size: 'sm' })
      expect(await readLevelRows(page.locator("[data-ground='card'] > [data-block]"))).toEqual(small)
      expect(await readLevelRows(page.locator("[data-corners='md'] > [data-place] > [data-block]"))).toEqual(rounded)
      for (const inside of MODES) {
        expect(await readLevelRows(page.locator(`[data-size='lg'][data-mode='${inside}'] > [data-place] > [data-block]`))).toEqual(large)
      }
    })

    test(`pillars/fit gives every level the ground it stands on with ${corners} corners in ${mode}`, async ({ page }) => {
      await open(page, 'pillars/fit/Grounds', choices)
      const grounds = await readGrounds(page, SOLIDS)
      expect([...new Set(grounds.map(({ name }) => name))]).toEqual(GROUNDS)
      expect(grounds.flatMap((ground) => judgeGround(ground, SOLIDS))).toEqual([])
    })
  }
}

async function readPageLevels(page: Page, axes: Axes): Promise<LevelRow[]> {
  await open(page, 'pillars/fit/Levels', axes)
  return readLevelRows(page.locator('main > [data-block]'))
}

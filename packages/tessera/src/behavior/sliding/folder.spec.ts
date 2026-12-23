import { expect, test, type Page } from '@playwright/test'
import { CORNERS, MODES, openStill, SCREEN_SCALES, withScreenScale, type Axes } from '../../../test/browser/open'
import { colorAt, takePicture, type Picture, type Point } from '../../../test/browser/picture'

type Folder = {
  readonly name: string
  readonly left: number
  readonly right: number
  readonly top: number
  readonly sheet: number
  readonly round: number
  readonly gaps: readonly [number, number]
  readonly paper: Point
}

const DEMO = 'blocks/pill/Folder'
const NO_LETTERS = "[role='tab'] { color: transparent !important }"
const NOISE = 1.5 / 255
const EDGE = 2
const DEEP = 8

for (const scale of SCREEN_SCALES) {
  test(`a folder tab and its sheet are one piece without a line inside on a screen of ${scale * 100}%`, async ({ browserName, baseURL }) => {
    test.skip(browserName !== 'chromium', 'only Chromium takes the real scale of a screen')
    await withScreenScale(scale, baseURL ?? '', checkEveryLook)
  })
}

test('a folder tab and its sheet are one piece without a line inside', async ({ page }) => checkEveryLook(page))

test('a folder tab and its sheet are one piece without a line inside in a picture of twice the size', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL: baseURL ?? '', deviceScaleFactor: 2 })
  await checkEveryLook(page)
  await page.close()
})

async function checkEveryLook(page: Page): Promise<void> {
  const problems: string[] = []
  for (const corners of CORNERS) for (const mode of MODES) problems.push(...(await findLines(page, { corners, mode })))
  expect(problems).toEqual([])
}

async function findLines(page: Page, axes: Axes): Promise<string[]> {
  await openStill(page, DEMO, axes)
  await page.addStyleTag({ content: NO_LETTERS })
  const folders = await page.getByRole('tablist').evaluateAll(measureFolders)
  const [scale, picture] = [await page.evaluate(() => devicePixelRatio), await takePicture(page)]
  return folders.flatMap((folder) => {
    const look = `${folder.name} with ${Object.values(axes).join(' ')}`
    const [lines, teeth] = [listStrange(folder, picture, scale), listTeeth(folder, picture, scale)]
    const [first, tooth] = [lines[0], teeth[0]]
    return [
      ...(first ? [`${look} has ${lines.length} strange pixels, the first ${first.x}, ${first.y} from the sheet`] : []),
      ...(tooth ? [`${look} has an edge that is not straight in ${teeth.length} pixels, the first ${tooth.x}, ${tooth.y} from the sheet`] : []),
    ]
  })
}

function listTeeth({ left, sheet, gaps }: Folder, picture: Picture, scale: number): Point[] {
  if (gaps[0] >= EDGE) return []
  const [edge, first] = [Math.round(left * scale), Math.ceil((sheet - DEEP) * scale)]
  const columns = Array.from({ length: Math.ceil(EDGE * 2 * scale) }, (_, index) => edge + index)
  const rows = Array.from({ length: Math.floor((sheet + DEEP) * scale) - first }, (_, index) => first + index)
  const isStrange = (column: number, row: number): boolean => {
    const wanted = colorAt(picture, column, first)
    return colorAt(picture, column, row).some((channel, index) => Math.abs(channel - (wanted[index] ?? 0)) > NOISE)
  }
  return rows.flatMap((row) => columns.filter((column) => isStrange(column, row)).map((column) => ({ x: (column - edge) / scale, y: row / scale - sheet })))
}

function listStrange(folder: Folder, picture: Picture, scale: number): Point[] {
  const { name, left, right, top, sheet, round, gaps, paper } = folder
  const wanted = colorAt(picture, Math.floor(paper.x * scale), Math.floor(paper.y * scale))
  const strange: Point[] = []
  let seen = 0
  for (let row = Math.ceil((top + Math.max(round, EDGE)) * scale); row < (sheet + DEEP) * scale; row += 1) {
    for (let column = Math.ceil((left - gaps[0]) * scale); column < (right + gaps[1]) * scale; column += 1) {
      const point = { x: (column + 0.5) / scale, y: (row + 0.5) / scale }
      if (!isInside(point, folder)) continue
      seen += 1
      if (colorAt(picture, column, row).some((channel, index) => Math.abs(channel - (wanted[index] ?? 0)) > NOISE)) strange.push({ x: point.x - left, y: point.y - sheet })
    }
  }
  if (seen < (right - left) * DEEP) throw new Error(`Only ${seen} pixels of ${name} were looked at`)
  return strange
}

function isInside({ x, y }: Point, { left, right, sheet, round, gaps }: Folder): boolean {
  const [toLeft, toRight] = [left - x, x - right]
  if (toLeft <= -EDGE && toRight <= -EDGE) return true
  const [beside, gap] = toLeft > toRight ? [toLeft, gaps[0]] : [toRight, gaps[1]]
  const foot = Math.min(round, gap / 2)
  if (beside > foot || gap < EDGE || y < sheet - foot) return false
  return y > sheet + EDGE || Math.hypot(foot - beside, y - sheet + foot) > foot + EDGE
}

function measureFolders(strips: readonly Element[]): Folder[] {
  return strips.map((strip) => {
    const [chosen, foot] = [strip.querySelector("[aria-selected='true']"), strip.querySelector("[data-part='gapLeft']")]
    const sheet = strip.nextElementSibling?.getBoundingClientRect()
    if (!chosen || !foot || !sheet) throw new Error('A strip without a chosen tab or without a sheet')
    const [tile, { top }] = [chosen.getBoundingClientRect(), strip.getBoundingClientRect()]
    const [left, right] = [tile.left - (tile.top - top), tile.right + (tile.top - top)]
    return {
      name: chosen.textContent ?? '',
      left,
      right,
      top,
      sheet: sheet.top,
      round: foot.getBoundingClientRect().height,
      gaps: [left - sheet.left, sheet.right - right],
      paper: { x: sheet.right - sheet.width / 4, y: (sheet.top + sheet.bottom) / 2 },
    }
  })
}

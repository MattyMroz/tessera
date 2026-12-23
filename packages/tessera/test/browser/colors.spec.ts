import { expect, test, type Page } from '@playwright/test'
import { CHOICES } from '../../src/theme/choices'
import { readPalettes, type Palette } from './color-grounds'
import { judgePairs } from './color-pairs'
import { judgeWords, readWords } from './color-words'
import { lightnessOf } from './contrast'
import { ELEMENT_NAMES, pagesOf } from './demo-names'
import { readLimits } from './limits'
import { MODES, open, openStill, showWholePage } from './open'
import { takePicture } from './picture'

const LIMITS = readLimits()
const DEMO = 'pillars/fit/Levels'
const OWN_ACCENTS = ['#000000', '#ffffff', '#ffff00', '#0000ff', '#ff0000', '#808080', 'oklch(0.74 0.1 200)', 'oklch(0.76 0.1 200)', 'hsl(120 100% 20%)']
const WITH_SHADOW = ['card', 'popup', 'window']
const WHITE_FROM = 0.5
const CLOSE = 0.0005

for (const mode of MODES) {
  test(`pillars/color keeps the contrast of every pair in ${mode} with every accent`, async ({ page }) => {
    await open(page, DEMO)
    const verdicts: (string | undefined)[] = []
    for (const accent of CHOICES.accent) {
      const palettes = await readPalettes(page, { mode, accent })
      verdicts.push(...palettes.filter(({ level }) => level !== 'ink' || accent === 'ink').flatMap((palette) => judgePairs(palette, LIMITS)))
    }
    console.log(`${verdicts.length} pairs of colors in ${mode} with ${CHOICES.accent.length} accents`)
    expect([...new Set(verdicts.flatMap((problem) => problem ?? []))]).toEqual([])
  })

  test(`pillars/color writes in white only on accents that are dark enough in ${mode}`, async ({ page }) => {
    await open(page, DEMO)
    const problems: string[] = []
    const chosen = CHOICES.accent.filter((accent) => accent !== 'ink').map((accent) => ({ mode, accent }))
    for (const theme of [...chosen, ...OWN_ACCENTS.map((own) => ({ mode, accent: 'custom', own }))]) {
      const [palette] = await readPalettes(page, theme)
      if (palette) problems.push(...judgeAccent(palette).map((problem) => `${'own' in theme ? theme.own : theme.accent} ${problem}`))
    }
    expect(problems).toEqual([])
  })
}

test('pillars/depth sets every level of dark apart from the level under it', async ({ page }) => {
  await open(page, DEMO)
  const levels = (await readPalettes(page, { mode: 'dark', accent: 'ink' })).filter(({ level }) => level !== 'ink')
  const edged = await listEdgedLevels(page)
  const pairs = levels.flatMap((under, index) => levels.slice(index + 1).map((above) => ({ under, above })))
  const same = pairs.filter(({ under, above }) => !edged.includes(above.level) && Math.abs(lightnessOf(above.read('own-ground')) - lightnessOf(under.read('own-ground'))) < LIMITS.levelStep)
  expect(edged.length).toBeGreaterThan(0)
  expect(same.map(({ under, above }) => `${above.level} on ${under.level}`)).toEqual([])
})

for (const name of ELEMENT_NAMES) {
  for (const mode of MODES) {
    test(`${name} writes every word in a color that can be read on its ground in ${mode}`, async ({ page }) => {
      const problems: string[] = []
      for (const demo of pagesOf(name)) {
        await openStill(page, demo, { mode })
        await showWholePage(page)
        problems.push(...judgeWords(await readWords(page), await takePicture(page), LIMITS))
      }
      expect(problems).toEqual([])
    })
  }
}

async function listEdgedLevels(page: Page): Promise<string[]> {
  return page.evaluate((levels) => {
    const probe = document.body.appendChild(document.createElement('div'))
    return levels.filter((level) => {
      probe.style.setProperty('box-shadow', `var(--ts-depth-${level}-shadow)`)
      return getComputedStyle(probe).boxShadow.includes('inset')
    })
  }, WITH_SHADOW)
}

function judgeAccent({ read }: Palette): string[] {
  const accent = lightnessOf(read('color-accent'))
  const isWhite = lightnessOf(read('color-on-accent')) > WHITE_FROM
  const { darkestAccent, palestAccent, whiteLettersBelow } = LIMITS
  return [
    ...(accent >= darkestAccent - CLOSE && accent <= palestAccent + CLOSE ? [] : [`has the lightness ${accent.toFixed(3)}, not between ${darkestAccent} and ${palestAccent}`]),
    ...(isWhite === accent < whiteLettersBelow ? [] : [`has ${isWhite ? 'white' : 'dark'} letters at the lightness ${accent.toFixed(3)}`]),
  ]
}

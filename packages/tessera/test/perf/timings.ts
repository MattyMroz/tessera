import { BUDGETS, SLOWER } from './budgets'
import { withLab, type Bench, type Lab, type Scene } from './lab'
import { atPace, measureChange, MODE, SIZE, type Axis } from './main-thread'
import { waitForCalm } from './processor'
import { findPoints } from './visit'

type Timed = 'modeChange' | 'modeChangeSlow' | 'sizeChange' | 'sizeChangeSlow' | 'answerSlow'

type Timing = { readonly name: Timed; readonly measure: (lab: Lab) => Promise<number> }

const FRESH_PAGES = 3
const NO_LONGER_NOISE = 2

const TIMINGS: readonly Timing[] = [
  { name: 'modeChange', measure: (lab) => measureChange(lab, MODE) },
  { name: 'modeChangeSlow', measure: (lab) => measureSlowly(lab, MODE) },
  { name: 'sizeChange', measure: (lab) => measureChange(lab, SIZE) },
  { name: 'sizeChangeSlow', measure: (lab) => measureSlowly(lab, SIZE) },
  { name: 'answerSlow', measure: (lab) => atPace(lab.cdp, SLOWER, () => measureAnswer(lab)) },
]

export async function measureTimings(bench: Bench, scene: Scene): Promise<Readonly<Record<Timed, number>>> {
  const best: Record<Timed, number> = { modeChange: Infinity, modeChangeSlow: Infinity, sizeChange: Infinity, sizeChangeSlow: Infinity, answerSlow: Infinity }
  let left = TIMINGS
  for (let turn = 0; turn < FRESH_PAGES && left.length > 0; turn += 1) {
    const now = left
    await waitForCalm()
    await withLab(bench, scene, async (lab) => {
      for (const { name, measure } of now) best[name] = Math.min(best[name], await measure(lab))
    })
    left = now.filter(({ name }) => best[name] > BUDGETS[name].limit && best[name] < BUDGETS[name].limit * NO_LONGER_NOISE)
  }
  return best
}

export async function readKinds({ page }: Lab): Promise<readonly string[]> {
  return (await page.locator('[data-kinds]').getAttribute('data-kinds'))?.split(' ') ?? []
}

function measureSlowly(lab: Lab, axis: Axis): Promise<number> {
  return atPace(lab.cdp, SLOWER, () => measureChange(lab, axis))
}

async function measureAnswer(lab: Lab): Promise<number> {
  let slowest = 0
  for (const kind of await readKinds(lab)) {
    const [point] = await findPoints(lab.page, kind)
    if (!point) continue
    slowest = Math.max(slowest, await lab.answer(() => lab.page.mouse.click(point.x, point.y)))
    await lab.page.keyboard.press('Escape')
  }
  return slowest
}

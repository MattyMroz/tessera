import type { Page } from '@playwright/test'
import { rest, type Lab } from './lab'
import { atPace, MODE, SIZE, type Axis } from './main-thread'
import { analyzeMotion, measureHandFrames, type MotionReport } from './motion-frames'
import { SLOWER } from './budgets'
import { recordTrace } from './trace'

export type Point = { readonly x: number; readonly y: number }

export type Touches = { readonly hover: number; readonly press: number; readonly choice: number; readonly opening: number }

type Act = { readonly commits: number; readonly opened: boolean }

const MOST_POINTS = 3
const AWAY: Point = { x: 1, y: 1 }
const INTERACTIVE = 'a[href], button, input, select, textarea, [tabindex="0"], [role="button"], [role="radio"], [role="tab"], [role="switch"], [role="checkbox"], [role="slider"], [role="combobox"]'
const FOLLOWS_A_HAND = '[role="slider"], [role="separator"][tabindex]'
const HAND_STEPS = 24
const HAND_STEP = 5

export async function findPoints(page: Page, piece: string, selector = INTERACTIVE, most = MOST_POINTS): Promise<readonly Point[]> {
  return page.locator(`[data-piece="${piece}"]`).first().evaluate(
    (host, { wanted, count }) => {
      const isUsable = (element: Element): boolean => element.checkVisibility() && !element.matches(':disabled, [aria-disabled="true"], [aria-hidden="true"], [aria-hidden="true"] *')
      const found = [...host.querySelectorAll(wanted)].filter(isUsable).slice(0, count)
      host.scrollIntoView({ block: 'center' })
      return (found.length > 0 ? found : [host]).map((element) => {
        const { left, top, width, height } = element.getBoundingClientRect()
        return { x: left + width / 2, y: top + height / 2 }
      })
    },
    { wanted: selector, count: most },
  )
}

export async function touchPiece(lab: Lab, piece: string): Promise<Touches & { readonly motion: MotionReport }> {
  const touches: Touches[] = []
  const events = await recordTrace(lab, async () => {
    for (const point of await findPoints(lab.page, piece)) touches.push(await touchPoint(lab, point))
    await lab.page.mouse.move(AWAY.x, AWAY.y)
  })
  const most = (name: keyof Touches): number => Math.max(0, ...touches.map((one) => one[name]))
  return { hover: most('hover'), press: most('press'), choice: most('choice'), opening: most('opening'), motion: analyzeMotion(events) }
}

export async function countThemeCommits(lab: Lab): Promise<number> {
  const turn = async ({ name, values }: Axis): Promise<void> => {
    for (const value of values) await lab.page.evaluate(([axis, wanted]) => document.documentElement.setAttribute(axis, wanted), [`data-${name}`, value] as const)
  }
  const commits = await lab.commits(async () => {
    await turn(MODE)
    await turn(SIZE)
  })
  return commits.length
}

export async function measureHand(lab: Lab, piece: string): Promise<number | undefined> {
  if ((await lab.page.locator(`[data-piece="${piece}"]`).locator(FOLLOWS_A_HAND).count()) === 0) return undefined
  const [grip] = await findPoints(lab.page, piece, FOLLOWS_A_HAND, 1)
  if (!grip) return undefined
  const { mouse } = lab.page
  const drag = async (): Promise<void> => {
    await mouse.move(grip.x, grip.y)
    await mouse.down()
    for (let step = 1; step <= HAND_STEPS; step += 1) await mouse.move(grip.x + step * HAND_STEP, grip.y)
    await mouse.up()
  }
  return atPace(lab.cdp, SLOWER, async () => {
    const events = await recordTrace(lab, drag)
    return Math.max(0, ...measureHandFrames(events))
  })
}

async function touchPoint(lab: Lab, { x, y }: Point): Promise<Touches> {
  const { mouse, keyboard } = lab.page
  const hover = await act(lab, () => mouse.move(x, y))
  const press = await act(lab, () => mouse.down())
  const choice = await act(lab, () => mouse.up())
  await keyboard.press('Escape')
  await rest(lab.page)
  const count = ({ commits, opened }: Act, wanted: boolean): number => (opened === wanted ? commits : 0)
  const opening = Math.max(...[hover, press, choice].map((one) => count(one, true)))
  return { hover: count(hover, false), press: count(press, false), choice: count(choice, false), opening }
}

async function act({ page, commits }: Lab, action: () => Promise<unknown>): Promise<Act> {
  const countThings = (): Promise<number> => page.evaluate(() => document.body.childElementCount)
  const before = await countThings()
  const heard = await commits(action)
  return { commits: heard.length, opened: (await countThings()) > before }
}

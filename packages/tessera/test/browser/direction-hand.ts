import type { Table } from './bench-table'
import { AWAY, GRIP, LEFT, POPUPS, RIGHT, type Direction } from './direction-walk'
import type { Finding } from './findings'
import { settle } from './open'

type Grip = { readonly x: number; readonly y: number; readonly left: number; readonly right: number }

export async function listPopups({ page }: Table, wanted: Direction): Promise<Finding[]> {
  const given = await page
    .locator(POPUPS)
    .filter({ visible: true })
    .evaluateAll((popups) => popups.map((popup) => ({ role: popup.getAttribute('role'), direction: getComputedStyle(popup).direction })))
  return given.flatMap(({ role, direction }) => (direction === wanted ? [] : [{ what: 'a list or a window does not take the direction of its place', where: `${direction} in the ${role}` }]))
}

export async function dragSliders({ page }: Table, count: number): Promise<Finding[]> {
  const findings: Finding[] = []
  for (let place = 0; place < count; place += 1) {
    const walker = page.locator(`[data-walker='${place}'][role='slider']`)
    if ((await walker.count()) === 0) continue
    const steps: number[] = []
    for (const way of [RIGHT, LEFT]) {
      const { x, y, left, right } = await walker.evaluate(readGrip, GRIP)
      await page.mouse.move(x, y)
      await page.mouse.down()
      await page.mouse.move(way === RIGHT ? right : left, y, { steps: 4 })
      await settle(page)
      steps.push(((await walker.evaluate(readGrip, GRIP)).x - x) * way.sign)
      await page.mouse.up()
      await settle(page)
    }
    const where = `${steps.map((step) => `${step.toFixed(1)}px`).join(' to the right and ')} to the left at slider number ${place}`
    if (steps.some((step) => step < -AWAY)) findings.push({ what: 'a slider goes away from the hand', where })
    if (steps.every((step) => step < AWAY)) findings.push({ what: 'a slider does not go with the hand', where })
  }
  return findings
}

function readGrip(slider: Element, grip: string): Grip {
  const { x, y, width, height } = (slider.querySelector(grip) ?? slider).getBoundingClientRect()
  const { left, right } = (slider.closest("[data-block='bar']") ?? slider).getBoundingClientRect()
  return { x: x + width / 2, y: y + height / 2, left, right }
}

import type { Page } from '@playwright/test'

export type RowOrder = readonly (readonly number[])[]

export type RowState = { readonly width: number; readonly steps: number; readonly faults: readonly string[] }

export async function setRoom(page: Page, width: number): Promise<void> {
  await page.evaluate(async (room) => {
    const outer = document.getElementById('room')
    if (outer) outer.style.width = `${room}px`
    for (let frame = 0; frame < 4; frame += 1) await new Promise((resolve) => requestAnimationFrame(resolve))
  }, width)
}

export async function sweepRow(page: Page, id: string, order: RowOrder, widths: readonly number[], rest = 4): Promise<readonly RowState[]> {
  return page.evaluate(judgeWidths, { id, order, widths, rest })
}

export async function readNaturalWidth(page: Page, id: string): Promise<number> {
  return page.locator(`#${id}`).evaluate((row) => {
    if (!(row instanceof HTMLElement)) throw new Error('No row')
    const before = row.style.cssText
    row.style.cssText = `${before}; width: max-content; max-width: none`
    const { width } = row.getBoundingClientRect()
    row.style.cssText = before
    return width
  })
}

type Sweep = { readonly id: string; readonly order: RowOrder; readonly widths: readonly number[]; readonly rest: number }

async function judgeWidths({ id, order, widths, rest }: Sweep): Promise<readonly RowState[]> {
  const row = document.getElementById(id)
  const room = document.getElementById('room')
  const more = row?.querySelector('[data-more]')
  if (!row || !room || !(more instanceof HTMLElement)) throw new Error(`No row ${id}`)
  const list = row.querySelector(':scope > [data-slot]') ?? row
  const things = [...list.children].filter((child) => child instanceof HTMLElement).filter((child) => child !== more && !child.matches('[data-pill]'))

  const line = row.parentElement
  const beside = [...(line?.children ?? [])].filter((child) => line !== room && child !== row)
  const readRoom = (): number => {
    const gap = line ? Number.parseFloat(getComputedStyle(line).columnGap) : 0
    return beside.reduce((left, child) => left - gap - child.getBoundingClientRect().width, room.getBoundingClientRect().width)
  }
  const readNatural = (): number => {
    const before = row.style.cssText
    row.style.cssText = `${before}; width: max-content; max-width: none; flex: none`
    const { width } = row.getBoundingClientRect()
    row.style.cssText = before
    return width
  }
  const isHidden = (step: readonly number[]): boolean => step.every((index) => things[index]?.hidden)
  const wouldFitWithOneMore = (steps: number): boolean => {
    const back = [...(order[steps - 1] ?? []).map((index) => things[index]), ...(steps === 1 ? [more] : [])]
    for (const element of back) element?.toggleAttribute('hidden')
    const width = readNatural()
    for (const element of back) element?.toggleAttribute('hidden')
    return width <= readRoom()
  }
  const judge = (width: number): RowState => {
    const steps = order.filter(isHidden).length
    const hidden = things.filter((thing) => thing.hidden)
    const faults = [
      order.slice(0, steps).every(isHidden) && hidden.length === order.slice(0, steps).flat().length ? '' : 'hides out of order',
      more.textContent === `+${hidden.filter(({ role }) => role !== 'separator').length}` ? '' : `calls itself ${more.textContent}`,
      more.hidden === (steps === 0) ? '' : 'shows the more button wrongly',
      readNatural() <= readRoom() + 0.01 || steps === order.length ? '' : 'does not fit',
      steps === 0 || !wouldFitWithOneMore(steps) ? '' : 'hides too much',
    ]
    return { width, steps, faults: faults.filter((fault) => fault !== '') }
  }

  const states: RowState[] = []
  for (const width of widths) {
    room.style.width = `${width}px`
    for (let frame = 0; frame < rest; frame += 1) await new Promise((resolve) => requestAnimationFrame(resolve))
    states.push(judge(width))
  }
  return states
}

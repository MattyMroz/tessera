import type { Page } from '@playwright/test'
import { layOver, lightnessOf } from './contrast'
import type { Limits } from './limits'
import { showColor, type Color } from './pillar-values'
import { lookAt, readColors, readShadow, type Sight, type Thing } from './state-things'
import { paintOf, rowOf, type Paint, type readStateRows, type State } from './state-table'

type Rules = { readonly rows: ReturnType<typeof readStateRows>; readonly limits: Limits }

const CLOSE = 2 / 255
const GROUND = 'var(--ts-own-ground)'
const SHRUNK = 'var(--ts-state-press-scale)'
const CLEAR = /^rgba\(0, 0, 0, 0\) 0px 0px 0px [\d.]+px inset$/
const [INK, QUIET, DANGER, ON_ACCENT, MUTED] = ['color-ink', 'color-quiet', 'color-danger', 'color-on-accent', 'state-muted'].map((name) => `var(--ts-${name})`)
const EDGES: Readonly<Record<string, string>> = { soft: 'var(--ts-color-fill-edge)', 'soft danger': 'var(--ts-color-danger-edge)' }

export async function judgeLasting(page: Page, thing: Thing, { rows }: Pick<Rules, 'rows'>): Promise<string[]> {
  const state = thing.isChosen ? 'chosen' : thing.isOpen ? 'hover' : 'rest'
  return judgeSight(thing, await lookAt(page, thing.box), undefined, state, rows)
}

export async function judgeStates(page: Page, thing: Thing, { rows, limits }: Rules): Promise<string[]> {
  const { box, name } = thing
  const judge = async (sight: Sight, state: State, before?: Sight): Promise<string[]> => judgeSight(thing, sight, before, state, rows)
  await page.mouse.move(0, 0)
  const rest = await lookAt(page, box)
  const restState = thing.isChosen ? 'chosen' : thing.isOpen ? 'hover' : 'rest'
  await box.hover()
  const hover = await lookAt(page, box)
  const problems = [...(await judge(rest, restState)), ...(await judge(hover, thing.isChosen ? 'chosen' : 'hover', rest))]
  if (thing.isChosen || thing.isOpen) return problems
  await page.mouse.down()
  const press = await lookAt(page, box)
  await page.mouse.move(0, 0)
  await page.mouse.up()
  const after = await lookAt(page, box)
  const scale = await readScale(thing)
  return [
    ...problems,
    ...(await judge(press, 'press', hover)),
    ...judgeStep(`${name} under the cursor`, rest, hover, limits.hoverStep),
    ...(thing.look === 'field' ? [] : judgeStep(`${name} in a press`, hover, press, limits.pressStep)),
    ...(press.scale === (thing.isBending ? scale : rest.scale) ? [] : [`${name} has the scale ${press.scale} in a press`]),
    ...(new Set([rest.place, hover.place, press.place]).size === 1 ? [] : [`the box around ${name} moves in a press`]),
    ...(isClose(after.background, rest.background) ? [] : [`${name} does not go back to rest after a press that ends outside`]),
  ]
}

export async function judgeDisabled(page: Page, thing: Thing): Promise<string[]> {
  const { box, name } = thing
  await page.mouse.move(0, 0)
  const rest = await lookAt(page, box)
  await box.hover({ force: true })
  const hover = await lookAt(page, box)
  const faded = await box.evaluate((element) => {
    const around: Element[] = []
    for (let one: Element | null = element; one; one = one.parentElement) around.push(one)
    return around.filter((one) => getComputedStyle(one).opacity !== '1').length
  })
  const hasNoFill = ['ghost', 'tile'].includes(thing.look) && !thing.isChosen
  return [
    ...(await judgePaint(thing, rest, undefined, { layers: hasNoFill ? [] : ['var(--ts-state-1)'] }, 'disabled')),
    ...(await judgeLetters(thing, rest, 'disabled')),
    ...(isClose(rest.background, hover.background) ? [] : [`${name} changes under the cursor although it is disabled`]),
    ...(faded === 0 ? [] : [`${name} is faded as a whole`]),
    ...(hasNoFill ? [] : await judgeEdge({ ...thing, look: 'soft', tone: '' }, rest, 'disabled')),
  ]
}

async function judgeSight(thing: Thing, sight: Sight, before: Sight | undefined, state: State, rows: Rules['rows']): Promise<string[]> {
  return [
    ...(await judgePaint(thing, sight, before, paintOf(rowOf(rows, thing), state, thing), state)),
    ...(await judgeEdge(thing, sight, state)),
    ...(await judgeLetters(thing, sight, state)),
  ]
}

async function judgeLetters({ box, name, look, tone }: Thing, { letters, end }: Sight, state: State | 'disabled'): Promise<string[]> {
  const isQuiet = look === 'tile' && state === 'rest'
  const wanted = state === 'disabled' ? MUTED : tone === 'danger' ? DANGER : look === 'solid' ? ON_ACCENT : isQuiet ? QUIET : INK
  const wantedEnd = state === 'disabled' ? MUTED : look === 'tile' && state === 'chosen' ? INK : QUIET
  const [ink = letters, endInk = letters] = await readColors(box, [wanted ?? '', wantedEnd ?? ''])
  return [
    ...(isClose(letters, ink) ? [] : [`the letters of ${name} in ${state} are ${showColor(letters)} instead of ${showColor(ink)} (${wanted})`]),
    ...(!end || isClose(end, endInk) ? [] : [`the letters at the end of ${name} in ${state} are ${showColor(end)} instead of ${showColor(endInk)} (${wantedEnd})`]),
  ]
}

async function judgePaint({ box, name }: Thing, sight: Sight, before: Sight | undefined, paint: Paint | undefined, state: string): Promise<string[]> {
  if (!paint) return [`the table has no look for ${name} when it is ${state}`]
  if ('towards' in paint) {
    const [target] = await readColors(box, [paint.towards])
    const isRight = target && before && lightnessOf(sight.background) > lightnessOf(before.background) === lightnessOf(target) > lightnessOf(before.background)
    return isRight ? [] : [`${name} does not go towards ${paint.towards} in ${state}`]
  }
  const [ground, ...layers] = await readColors(box, [GROUND, ...paint.layers])
  if (!ground) throw new Error(`Nobody knows what ${name} stands on`)
  const wanted = layers.reduceRight<Color>((under, layer) => layOver(layer, under), ground)
  return isClose(sight.background, wanted) ? [] : [`${name} in ${state} is ${showColor(sight.background)} instead of ${showColor(wanted)} (${paint.layers.join(' on ') || 'nothing'})`]
}

async function judgeEdge({ box, name, look, tone }: Thing, { shadow }: Sight, state: State | 'disabled'): Promise<string[]> {
  const edge = EDGES[`${look} ${tone}`.trim()]
  const raised = look === 'raised' ? 'var(--ts-depth-raised-shadow)' : look === 'tile' && state === 'chosen' ? 'var(--ts-depth-tile-shadow)' : undefined
  const wanted = (await readShadow(box, raised ?? (edge === undefined ? 'none' : `inset 0 0 0 var(--ts-size-pixel) ${edge}`))).replace(CLEAR, 'none')
  return shadow.replace(CLEAR, 'none') === wanted ? [] : [`${name} in ${state} has the shadow ${shadow} instead of ${wanted}`]
}

function judgeStep(what: string, before: Sight, after: Sight, least: number): string[] {
  const step = Math.abs(lightnessOf(after.background) - lightnessOf(before.background))
  return step >= least ? [] : [`${what} changes its lightness by ${step.toFixed(3)}, less than ${least}`]
}

async function readScale({ box }: Thing): Promise<string> {
  return box.evaluate((element, scale) => {
    const probe = element.appendChild(document.createElement('div'))
    probe.style.setProperty('scale', scale)
    const text = getComputedStyle(probe).scale
    probe.remove()
    return text
  }, SHRUNK)
}

function isClose(first: Color, second: Color): boolean {
  return first.every((channel, index) => Math.abs(channel - (second[index] ?? 0)) <= CLOSE + 0.001)
}

import type { Page } from '@playwright/test'
import { layOver, lightnessOf } from './contrast'
import type { Limits } from './limits'
import { showColor, type Color } from './pillar-values'
import { lookAt, readColors, readShadow, type Sight } from './state-sight'
import { paintOf, rowOf, type Paint, type readStateRows, type State } from './state-table'
import type { Thing } from './state-things'

type Rules = { readonly rows: ReturnType<typeof readStateRows>; readonly limits: Limits }

const CLOSE = 2 / 255
const SHRUNK = 'var(--ts-state-press-scale)'
const CLEAR = /^rgba\(0, 0, 0, 0\) 0px 0px 0px [\d.]+px inset$/
const NOTHING: Paint = { layers: [] }
const INKS = {
  ink: 'var(--ts-color-ink)',
  onInk: 'var(--ts-color-on-ink)',
  quiet: 'var(--ts-color-quiet)',
  danger: 'var(--ts-color-danger)',
  onAccent: 'var(--ts-color-on-accent)',
  knob: 'var(--ts-color-knob)',
  knobOn: 'var(--ts-color-knob-on)',
  knobOff: 'var(--ts-color-knob-off)',
  muted: 'var(--ts-state-muted)',
} as const
const CAPSULE = 'capsule'
const FILL_EDGE = 'var(--ts-color-fill-edge)'
const EDGES: Readonly<Record<string, string>> = { soft: FILL_EDGE, field: FILL_EDGE, 'soft danger': 'var(--ts-color-danger-edge)', mark: 'var(--ts-color-mark-edge)' }
const WITHOUT_FILL: ReadonlySet<string> = new Set(['ghost', 'tile', 'bare', 'mark', 'row'])

export async function judgeLasting(page: Page, thing: Thing, { rows }: Pick<Rules, 'rows'>): Promise<string[]> {
  const state = thing.isChosen ? 'chosen' : thing.isOpen ? 'hover' : 'rest'
  return judgeSight(thing, await lookAt(page, thing.box), undefined, state, rows)
}

export async function judgeStill(page: Page, thing: Thing, { rows }: Pick<Rules, 'rows'>): Promise<string[]> {
  await page.mouse.move(0, 0)
  const rest = await lookAt(page, thing.box)
  await thing.box.hover()
  const hover = await lookAt(page, thing.box)
  const isMoved = !isClose(rest.background, hover.background) || rest.scale !== hover.scale || rest.shadow !== hover.shadow
  return [...(await judgeSight(thing, rest, undefined, 'rest', rows)), ...(isMoved ? [`${thing.name} changes under the cursor although a click does nothing to it`] : [])]
}

export async function judgeStates(page: Page, thing: Thing, { rows, limits }: Rules): Promise<string[]> {
  const { box, handle, name } = thing
  const judge = async (sight: Sight, state: State, before?: Sight): Promise<string[]> => judgeSight(thing, sight, before, state, rows)
  await page.mouse.move(0, 0)
  const rest = await lookAt(page, box)
  const scale = await readScale(thing)
  const restState = thing.isChosen ? 'chosen' : thing.isOpen || rest.isLit ? 'hover' : 'rest'
  await handle.hover()
  const hover = await lookAt(page, box)
  const problems = [...(await judge(rest, restState)), ...(await judge(hover, thing.isChosen ? 'chosen' : 'hover', rest))]
  if (thing.isChosen || thing.isOpen || rest.isLit) return problems
  await page.mouse.down()
  const press = await lookAt(page, box)
  await page.mouse.move(0, 0)
  await page.mouse.up()
  await page.evaluate(() => getSelection()?.empty())
  const after = (await box.count()) > 0 ? await lookAt(page, box) : rest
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
  const { box, handle, name } = thing
  await page.mouse.move(0, 0)
  const rest = await lookAt(page, box)
  await handle.hover({ force: true })
  const hover = await lookAt(page, box)
  const faded = await box.evaluate((element) => {
    const around: Element[] = []
    for (let one: Element | null = element; one; one = one.parentElement) around.push(one)
    return around.filter((one) => getComputedStyle(one).opacity !== '1').length
  })
  const hasNoFill = WITHOUT_FILL.has(thing.look) && !thing.isChosen
  const track = ['var(--ts-state-2)']
  const layers = thing.frame !== CAPSULE ? ['var(--ts-state-1)'] : thing.look === 'solid' ? [INKS.muted, ...track] : track
  return [
    ...(await judgePaint(thing, rest, undefined, { layers: hasNoFill ? [] : layers }, 'disabled')),
    ...(await judgeLetters(thing, rest, 'disabled')),
    ...(isClose(rest.background, hover.background) ? [] : [`${name} changes under the cursor although it is disabled`]),
    ...(faded === 0 ? [] : [`${name} is faded as a whole`]),
    ...(hasNoFill || thing.frame !== '' ? [] : await judgeEdge({ ...thing, look: 'soft', tone: '' }, rest, 'disabled')),
  ]
}

async function judgeSight(thing: Thing, sight: Sight, before: Sight | undefined, state: State, rows: Rules['rows']): Promise<string[]> {
  return [
    ...(await judgePaint(thing, sight, before, thing.look === 'bare' ? NOTHING : paintOf(rowOf(rows, thing), state, thing), state)),
    ...(await judgeEdge(thing, sight, state)),
    ...(await judgeLetters(thing, sight, state)),
  ]
}

async function judgeLetters(thing: Thing, { letters, quiets }: Sight, state: State | 'disabled'): Promise<string[]> {
  const { box, name, look } = thing
  const wanted = inkOf(thing, state)
  const wantedEnd = state === 'disabled' ? INKS.muted : look === 'tile' ? wanted : INKS.quiet
  const [ink, endInk] = await readColors(box, [wanted, wantedEnd])
  return [
    ...(!letters || !ink || isClose(letters, ink) ? [] : [`the letters of ${name} in ${state} are ${showColor(letters)} instead of ${showColor(ink)} (${wanted})`]),
    ...quiets.flatMap((quiet) => (!endInk || isClose(quiet, endInk) ? [] : [`the quiet letters of ${name} in ${state} are ${showColor(quiet)} instead of ${showColor(endInk)} (${wantedEnd})`])),
  ]
}

function inkOf({ frame, look, tone, letters, isQuiet }: Thing, state: State | 'disabled'): string {
  if (frame === CAPSULE && state === 'disabled') return look === 'solid' ? INKS.knobOn : INKS.knobOff
  if (state === 'disabled') return INKS.muted
  if (frame === CAPSULE) return look === 'solid' && letters === 'ink' ? INKS.onInk : INKS.knob
  if (tone === 'danger') return INKS.danger
  if (look === 'solid') return INKS.onAccent
  return isQuiet && state === 'rest' ? INKS.quiet : INKS.ink
}

async function judgePaint({ box, name }: Thing, sight: Sight, before: Sight | undefined, paint: Paint | undefined, state: string): Promise<string[]> {
  if (!paint) return [`the table has no look for ${name} when it is ${state}`]
  if ('towards' in paint) {
    const [target] = await readColors(box, [paint.towards])
    const isRight = target && before && lightnessOf(sight.background) > lightnessOf(before.background) === lightnessOf(target) > lightnessOf(before.background)
    return isRight ? [] : [`${name} does not go towards ${paint.towards} in ${state}`]
  }
  const layers = await readColors(box, paint.layers)
  const wanted = layers.reduceRight<Color>((under, layer) => layOver(layer, under), sight.around)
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

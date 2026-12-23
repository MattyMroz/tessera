import { layDown, type Palette } from './color-grounds'
import { apcaOf, layOver, lightnessOf, ratioOf } from './contrast'
import type { Limits } from './limits'
import { showColor, type Color } from './pillar-values'

type Place = { readonly name: string; readonly layers: readonly string[] }

type Step = { readonly from: Place; readonly to: Place; readonly limit: 'hoverStep' | 'pressStep' }

type Judge = (letters: Color, ground: Color) => string | undefined

const [ONE, TWO, THREE, TILE, RAISED] = ['state-1', 'state-2', 'state-3', 'depth-tile', 'depth-raised']
const [RED_ONE, RED_TWO, RED_THREE] = ['state-danger-1', 'state-danger-2', 'state-danger-3']

const ON = {
  ground: { name: 'the ground', layers: [] },
  fill: { name: 'a fill', layers: [ONE] },
  litFill: { name: 'a fill under the cursor', layers: [TWO] },
  pressedFill: { name: 'a pressed fill', layers: [THREE] },
  litInWell: { name: 'a tile of a well under the cursor', layers: [ONE, ONE] },
  pressedInWell: { name: 'a pressed tile of a well', layers: [ONE, TWO] },
  tile: { name: 'the chosen tile of a well', layers: [ONE, TILE] },
  raised: { name: 'a raised thing', layers: [RAISED] },
  litRaised: { name: 'a raised thing under the cursor', layers: [RAISED, ONE] },
  pressedRaised: { name: 'a pressed raised thing', layers: [RAISED, TWO] },
  red: { name: 'a red plate', layers: [RED_ONE] },
  litRed: { name: 'a red plate under the cursor', layers: [RED_TWO] },
  pressedRed: { name: 'a pressed red plate', layers: [RED_THREE] },
  full: { name: 'a full thing', layers: ['color-accent'] },
  litFull: { name: 'a full thing under the cursor', layers: ['state-full-hover-solid'] },
  pressedFull: { name: 'a pressed full thing', layers: ['state-full-press-solid'] },
} as const satisfies Readonly<Record<string, Place>>

const QUIET_PLACES = [ON.ground, ON.fill, ON.litFill, ON.litInWell, ON.pressedInWell, ON.red]
const LINE_PLACES = [ON.ground, ON.fill, ON.litFill, ON.litInWell]
const INK_PLACES = [...QUIET_PLACES, ON.pressedFill, ON.tile, ON.raised, ON.litRaised, ON.pressedRaised, ON.litRed, ON.pressedRed]

const STEPS: readonly Step[] = [
  { from: ON.ground, to: ON.fill, limit: 'hoverStep' },
  { from: ON.fill, to: ON.litFill, limit: 'hoverStep' },
  { from: ON.litFill, to: ON.pressedFill, limit: 'hoverStep' },
  { from: ON.fill, to: ON.litInWell, limit: 'hoverStep' },
  { from: ON.litInWell, to: ON.pressedInWell, limit: 'pressStep' },
  { from: ON.litInWell, to: ON.tile, limit: 'hoverStep' },
  { from: ON.raised, to: ON.litRaised, limit: 'hoverStep' },
  { from: ON.litRaised, to: ON.pressedRaised, limit: 'pressStep' },
  { from: ON.ground, to: ON.red, limit: 'hoverStep' },
  { from: ON.red, to: ON.litRed, limit: 'hoverStep' },
  { from: ON.litRed, to: ON.pressedRed, limit: 'pressStep' },
  { from: ON.full, to: ON.litFull, limit: 'hoverStep' },
  { from: ON.litFull, to: ON.pressedFull, limit: 'pressStep' },
]

export function judgePairs(palette: Palette, limits: Limits): (string | undefined)[] {
  const isEnoughInk = apcaFrom(limits.inkApca)
  const isEnoughQuiet: Judge = (letters, ground) => ratioFrom(limits.quietRatio)(letters, ground) ?? apcaFrom(limits.quietApca)(letters, ground)
  const isEnoughLine = ratioFrom(limits.lineRatio)
  const judge = (paint: string, places: readonly Place[], isEnough: Judge): (string | undefined)[] => places.map((place) => judgePair(palette, paint, place, isEnough))
  if (palette.level === 'ink') return [...judge('color-ink', [ON.ground, ON.fill], isEnoughInk), ...judge('color-quiet', [ON.ground, ON.fill], isEnoughQuiet)]
  return [
    ...judge('color-ink', INK_PLACES, isEnoughInk),
    ...judge('color-quiet', QUIET_PLACES, isEnoughQuiet),
    ...judge('color-danger', [ON.ground, ON.fill, ON.red, ON.litRed], ratioFrom(limits.dangerRatio)),
    ...judge('color-danger', [ON.pressedRed], ratioFrom(limits.pressedDangerRatio)),
    ...judge('focus-ring-color', [...LINE_PLACES, ON.pressedFill, ON.tile], isEnoughLine),
    ...judge('focus-edge-color', [ON.fill, ON.litFill], isEnoughLine),
    ...judge('color-mark-edge', LINE_PLACES, isEnoughLine),
    ...STEPS.map((step) => judgeStep(palette, step, limits)),
  ]
}

function judgePair(palette: Palette, paint: string, { name, layers }: Place, isEnough: Judge): string | undefined {
  const ground = layDown(palette, layers)
  const letters = layOver(palette.read(paint), ground)
  const problem = isEnough(letters, ground)
  return problem && `${paint} ${showColor(letters)} on ${name} ${showColor(ground)} of ${palette.level} has ${problem}`
}

function judgeStep(palette: Palette, { from, to, limit }: Step, limits: Limits): string | undefined {
  const step = Math.abs(lightnessOf(layDown(palette, to.layers)) - lightnessOf(layDown(palette, from.layers)))
  const problem = below('the step of lightness', Number(step.toFixed(3)), limits[limit])
  return problem && `${to.name} after ${from.name} on ${palette.level} has ${problem}`
}

function apcaFrom(least: number): Judge {
  return (letters, ground) => below('APCA', Math.round(apcaOf(letters, ground)), least)
}

function ratioFrom(least: number): Judge {
  return (letters, ground) => below('the contrast', ratioOf(letters, ground), least)
}

function below(what: string, given: number, least: number): string | undefined {
  return given >= least ? undefined : `${what} ${Number(given.toFixed(3))}, less than ${least}`
}

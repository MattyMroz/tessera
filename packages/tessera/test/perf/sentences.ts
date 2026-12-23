import { BUDGETS, SLOWER, type Breach, type Budget, type BudgetName, type Numbers } from './budgets'
import type { Measured } from './measure'
import { CALM } from './processor'

const NAMES: Readonly<Record<BudgetName, string>> = {
  motionCauses: 'kinds of main-thread work in a motion',
  motionFrame: 'main-thread work in a frame of a motion',
  handFrameSlow: `main-thread work in a frame of a drag at ×${SLOWER}`,
  hoverCommits: 'renders on a hover',
  pressCommits: 'renders on a press',
  choiceCommits: 'renders on a choice',
  themeCommits: 'renders on a change of theme',
  layers: 'compositor layers at rest',
  sharedListeners: 'listeners on the document that come with more pieces',
  modeChange: 'change of mode',
  modeChangeSlow: `change of mode at ×${SLOWER}`,
  sizeChange: 'change of size',
  sizeChangeSlow: `change of size at ×${SLOWER}`,
  answerSlow: `answer to a click at ×${SLOWER}`,
  styles: 'styles after gzip',
  ownCode: 'its own code after gzip',
}

export function describeElement({ numbers, motions, openingCommits, notes }: Measured): string {
  const calls = [
    { what: 'a hover', times: numbers.hoverCommits ?? 0 },
    { what: 'a press', times: numbers.pressCommits ?? 0 },
    { what: 'a change of theme', times: numbers.themeCommits ?? 0 },
  ].filter(({ times }) => times > 0)
  const renders = calls.map(({ what, times }) => `${what} renders ${repeat(times)}`).join(', ') || 'a hover, a press and a change of theme render nothing'
  const opening = openingCommits ? `, an opening renders ${repeat(openingCommits)}` : ''
  const drag = numbers.handFrameSlow === undefined ? '' : `, and a drag takes ${write(numbers.handFrameSlow, 'ms')} in a frame at ×${SLOWER}`
  return [
    `${write(numbers.ownCode, 'kB')} of its own code, and ${renders}.`,
    `A choice renders ${repeat(numbers.choiceCommits ?? 0)}${opening}, ${count(numbers.layers, 'layer')} at rest, ${describeMotion(numbers, motions ?? 0, notes)}${drag}.`,
  ].join(' ')
}

export function describeTimes(who: string, { modeChange, modeChangeSlow, sizeChange, sizeChangeSlow, answerSlow, layers, sharedListeners }: Numbers): string {
  const mode = `${write(modeChange, 'ms')} (${write(modeChangeSlow, 'ms')} at ×${SLOWER})`
  const size = `${write(sizeChange, 'ms')} (${write(sizeChangeSlow, 'ms')} at ×${SLOWER})`
  const rest = `${count(layers, 'layer')} at rest and ${count(sharedListeners, 'new listener')} on the document`
  return `${who} change the mode in ${mode} and the size in ${size}, and answer a click in ${write(answerSlow, 'ms')} at ×${SLOWER}, with ${rest}`
}

export function describeRatio(own: Numbers, other: Numbers, reference: string): string {
  const cost = ({ modeChange, sizeChange }: Numbers): number => (modeChange ?? 0) + (sizeChange ?? 0)
  return `${(cost(own) / Math.max(cost(other), 1)).toFixed(1)} times as much as ${reference}`
}

export function describeBreach({ subject, name, value, limit }: Breach): string {
  const { unit, rule }: Budget = BUDGETS[name]
  return `OVER ${rule} ${subject}: ${NAMES[name]} ${write(value, unit)}, limit ${write(limit, unit)}`
}

export function describeLoad(busy: number): string {
  const load = `the processor was ${busy} % busy`
  return busy < CALM ? load : `${load}, so the times are too high: measure them again on a calm machine`
}

function describeMotion({ motionCauses, motionFrame }: Numbers, motions: number, notes: readonly string[]): string {
  if (motionCauses) return `its motion keeps the main thread busy for ${write(motionFrame, 'ms')} in a frame (${notes.join(', ')})`
  return motions === 0 ? 'nothing in it moves' : `${count(motions, 'motion')} of it off the main thread`
}

function write(value: number | undefined, unit: Budget['unit']): string {
  if (value === undefined) return 'nothing measured'
  if (unit === 'times' || unit === 'pieces') return String(value)
  return `${value === 0 || value >= 10 ? value.toFixed(0) : value.toFixed(1)} ${unit}`
}

function count(value: number | undefined, what: string): string {
  return `${value || 'no'} ${what}${value === 1 ? '' : 's'}`
}

function repeat(times: number): string {
  if (times === 0) return 'nothing'
  return times === 1 ? 'once' : `${times} times`
}

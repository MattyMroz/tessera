import { read } from '../../src/eslint/nodes'

export type TraceEvent = {
  readonly name: string
  readonly phase: string
  readonly at: number
  readonly lasts: number
  readonly thread: string
  readonly id: string
  readonly data: object
}

export type MotionReport = {
  readonly motions: number
  readonly worst: number
  readonly causes: readonly string[]
}

type Span = { readonly property: string; readonly begin: number; readonly running: number; readonly end: number }

type Work = { readonly name: string; readonly frame: number; readonly lasts: number }

const FRAME = 'BeginMainThreadFrame'
const SCRIPT_FRAME = 'FireAnimationFrame'
const NEW_STYLE = 'UpdateLayoutTree'
const TASK = 'RunTask'
const WORK: ReadonlySet<string> = new Set(['Layout', 'Paint'])
const NAMED_EXCEPTIONS: ReadonlySet<string> = new Set(['background-color', 'color', 'stroke-dashoffset', 'filter'])
const HAS_NO_EFFECT = 1 << 17
const LONGEST_SCRIPT = 7
const REPEATED = [0, 1, 2] as const
const MICROSECONDS = 1000

export function analyzeMotion(events: readonly TraceEvent[]): MotionReport {
  const frames = listFrames(events)
  const spans = listSpans(events)
  const work = keepRepeated(listWork(events, frames, spans))
  const times = work.map(({ frame }) => work.reduce((sum, one) => (one.frame === frame ? sum + one.lasts : sum), 0) / MICROSECONDS)
  const causes = new Set([...listMainThreadProperties(events), ...work.map(({ name }) => name), ...findScriptLoop(events, frames)])
  return { motions: spans.length, worst: Math.max(0, ...times), causes: [...causes] }
}

export function measureHandFrames(events: readonly TraceEvent[]): readonly number[] {
  const frames = listFrames(events)
  const thread = events.find(({ name }) => name === FRAME)?.thread
  const tasks = events.filter((event) => event.name === TASK && event.thread === thread)
  return frames.slice(1, -1).map((begin, index) => {
    const end = frames[index + 2] ?? begin
    return tasks.reduce((sum, { at, lasts }) => (at >= begin && at < end ? sum + lasts : sum), 0) / MICROSECONDS
  })
}

function listFrames(events: readonly TraceEvent[]): readonly number[] {
  return events.flatMap(({ name, at }) => (name === FRAME ? [at] : []))
}

function listSpans(events: readonly TraceEvent[]): readonly Span[] {
  const open = new Map<string, Omit<Span, 'end'>>()
  const spans: Span[] = []
  for (const { name, phase, id, at, data } of events) {
    if (name !== 'Animation') continue
    const span = open.get(id)
    if (phase === 'b') open.set(id, { property: nameOf(data), begin: at, running: at })
    if (phase === 'n' && span && span.running === span.begin) open.set(id, { ...span, running: at })
    if (phase === 'e' && span) spans.push({ ...span, end: at })
    if (phase === 'e') open.delete(id)
  }
  return spans
}

function listWork(events: readonly TraceEvent[], frames: readonly number[], spans: readonly Span[]): readonly Work[] {
  const excused = spans.filter(({ property }) => NAMED_EXCEPTIONS.has(property))
  const inner = findInnerFrames(frames, spans)
  return events.flatMap(({ name, at, lasts }) => {
    const frame = frames.findLastIndex((begin) => begin <= at)
    const isExcused = excused.some(({ begin, end }) => at >= begin && at <= end)
    return WORK.has(name) && inner.has(frame) && !isExcused ? [{ name, frame, lasts }] : []
  })
}

function keepRepeated(work: readonly Work[]): readonly Work[] {
  const isBusy = (name: string, frame: number): boolean => work.some((one) => one.name === name && one.frame === frame)
  return work.filter(({ name, frame }) => REPEATED.some((before) => REPEATED.every((step) => isBusy(name, frame - before + step))))
}

function findInnerFrames(frames: readonly number[], spans: readonly Span[]): ReadonlySet<number> {
  const bounds = spans.flatMap(({ begin, running, end }) => {
    const start = frames.findLastIndex((frame) => frame <= begin)
    const last = frames.findLastIndex((frame) => frame <= end)
    const first = frames.findIndex((frame, index) => index > start && frame >= running)
    return first >= 0 && last > first ? [{ first, last, edges: [start, first, last - 2, last - 1, last] }] : []
  })
  const edges = new Set(bounds.flatMap((bound) => bound.edges))
  return new Set([...frames.keys()].filter((index) => !edges.has(index) && bounds.some(({ first, last }) => index > first && index < last)))
}

function listMainThreadProperties(events: readonly TraceEvent[]): readonly string[] {
  const names = new Map(events.flatMap(({ name, phase, id, data }) => (name === 'Animation' && phase === 'b' ? [[id, nameOf(data)]] : [])))
  return events.flatMap(({ name, id, data }) => {
    const failure = read(data, 'compositeFailed')
    const property = names.get(id) ?? ''
    if (name !== 'Animation' || typeof failure !== 'number' || (failure & ~HAS_NO_EFFECT) === 0 || NAMED_EXCEPTIONS.has(property)) return []
    return [`${property || 'a script motion'} on the main thread`]
  })
}

function findScriptLoop(events: readonly TraceEvent[], frames: readonly number[]): readonly string[] {
  const framesWith = (wanted: string): ReadonlySet<number> =>
    new Set(events.flatMap(({ name, at }) => (name === wanted ? [frames.findLastIndex((frame) => frame <= at)] : [])))
  const [scripted, styled] = [framesWith(SCRIPT_FRAME), framesWith(NEW_STYLE)]
  let run = 0
  let longest = 0
  for (const index of frames.keys()) {
    run = scripted.has(index) && styled.has(index) ? run + 1 : 0
    longest = Math.max(longest, run)
  }
  return longest > LONGEST_SCRIPT ? ['a new style from requestAnimationFrame in every frame'] : []
}

function nameOf(data: object): string {
  const name = read(data, 'displayName')
  return typeof name === 'string' ? name : ''
}

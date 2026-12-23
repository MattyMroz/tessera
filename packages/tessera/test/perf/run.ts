import { spawnSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { cpus } from 'node:os'
import { dirname, join } from 'node:path'
import { parseArgs } from 'node:util'
import { chromium } from '@playwright/test'
import { startHarness } from '../browser/serve'
import { findBreaches, type Breach, type Numbers } from './budgets'
import type { Bench } from './lab'
import { measureElement, measureScene, type Measured } from './measure'
import { describeBreach, describeElement, describeRatio, describeTimes } from './sentences'
import { listElements, measureStyles, readExcused } from './sizes'

type Results = Record<string, Measured>

const REFERENCE = 'button'
const LIBRARY = 'library'
const LOAD = 'load'

const { positionals } = parseArgs({ allowPositionals: true })

function say(line: string): void {
  process.stdout.write(`${line}\n`)
}

async function measureLibrary(bench: Bench): Promise<Results> {
  const results: Results = {}
  const { kinds, ...scene } = await measureScene(bench)
  results[LOAD] = scene
  say(`${LOAD}: ${describeTimes(kinds.length === 1 ? `500 pieces of ${kinds.join()}` : `500 pieces of ${kinds.length} elements`, scene.numbers)}.`)
  for (const name of listElements()) {
    const measured = await measureElement(bench, name)
    results[name] = measured
    say(`${name}: ${describeElement(measured)}`)
  }
  return results
}

async function measureBeside(bench: Bench, names: readonly string[]): Promise<Results> {
  const results: Results = {}
  let reference: Numbers | undefined
  for (const name of names) {
    const own = await measureElement(bench, name)
    const alone = await measureScene(bench, [name])
    results[name] = own
    results[`500 × ${name}`] = alone
    reference ??= alone.numbers
    say(`${name}: ${describeElement(own)} ${describeTimes('500 of them', alone.numbers)}, ${describeRatio(alone.numbers, reference, names[0] ?? name)}.`)
  }
  return results
}

function chooseNames(wanted: readonly string[]): readonly string[] {
  const known = listElements()
  const unknown = wanted.filter((name) => !known.includes(name))
  if (unknown.length > 0) throw new Error(`No element ${unknown.join(', ')}. Known: ${known.join(', ') || 'none yet'}`)
  return [...new Set([...known.filter((name) => name === REFERENCE), ...wanted])]
}

async function judge(results: Results): Promise<readonly Breach[]> {
  const found = await Promise.all(Object.entries(results).map(async ([subject, { numbers }]) => findBreaches(subject, numbers, await readExcused(subject))))
  return found.flat()
}

function ask(...words: readonly string[]): string {
  return spawnSync('git', words, { cwd: import.meta.dirname, encoding: 'utf8' }).stdout.trim()
}

function readProcessor(): { readonly busy: number; readonly all: number } {
  const times = cpus().map((core) => core.times)
  const all = times.flatMap((one) => Object.values(one)).reduce((sum, time) => sum + time, 0)
  return { busy: all - times.reduce((sum, { idle }) => sum + idle, 0), all }
}

function save(report: object): string {
  const folder = join(dirname(ask('rev-parse', '--path-format=absolute', '--git-common-dir')), 'tmp/build/perf')
  const file = join(folder, `${new Date().toISOString().slice(0, 19).replaceAll(':', '-')}-${positionals.join('-') || LOAD}.json`)
  mkdirSync(folder, { recursive: true })
  writeFileSync(file, `${JSON.stringify(report, null, 2)}\n`)
  return file
}

async function run(): Promise<number> {
  process.env.NODE_ENV = 'production'
  const names = positionals.length > 0 ? chooseNames(positionals) : []
  const before = readProcessor()
  const server = await startHarness({ port: Number(process.env.HARNESS_PORT ?? 0), from: 'dist' })
  const browser = await chromium.launch({ channel: 'chromium' })
  try {
    const bench: Bench = { browser, origin: String(server.url) }
    const styles = measureStyles()
    say(`${LIBRARY}: ${styles.toFixed(1)} kB of styles after gzip.`)
    const measured = names.length > 0 ? await measureBeside(bench, names) : await measureLibrary(bench)
    const results: Results = { [LIBRARY]: { numbers: { styles }, notes: [] }, ...measured }
    const breaches = await judge(results)
    for (const breach of breaches) say(describeBreach(breach))
    const after = readProcessor()
    const busy = Math.round((100 * (after.busy - before.busy)) / (after.all - before.all))
    const setting = { date: new Date().toISOString(), commit: ask('rev-parse', '--short', 'HEAD'), chromium: browser.version(), processor: cpus()[0]?.model, busy }
    say(`${breaches.length} over the budget, the processor was ${busy} % busy; numbers in ${save({ ...setting, results, breaches })}`)
    return breaches.length > 0 ? 1 : 0
  } finally {
    await browser.close()
    await server.stop(true)
  }
}

process.exitCode = await run()

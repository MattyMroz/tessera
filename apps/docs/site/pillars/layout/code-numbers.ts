import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

// ── Types ─────────────────────────────────────────────────────────────────────

export type CodeNumber = { readonly title: string; readonly value: string; readonly text: string; readonly file: string }

export type CodeNumbers = { readonly narrow: number; readonly leastPanel: number; readonly magnetReach: number; readonly magnets: readonly number[]; readonly list: readonly CodeNumber[] }

// ── Sources ───────────────────────────────────────────────────────────────────

const SRC = resolve(process.cwd(), '../../packages/tessera/src')
const PANEL = 'components/splitter/splitter-drive.ts'
const MAGNET = 'components/splitter/splitter-magnet.ts'
const PANE = 'components/leaves/leaves-arrange.ts'
const RESIZE = 'components/leaves/leaves-resize.ts'

function found(file: string, pattern: RegExp): string {
  const value = pattern.exec(readFileSync(resolve(SRC, file), 'utf8'))?.[1]
  if (value === undefined) throw new Error(`${file} no longer has ${pattern.source}`)
  return value
}

function narrowWidth(): number {
  const files = readdirSync(SRC, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.css'))
  const widths = new Set(files.flatMap((file) => [...readFileSync(resolve(SRC, file), 'utf8').matchAll(/@container \(inline-size (?:<|>=) (\d+)px\)/g)].map(([, width]) => Number(width))))
  const [only, ...others] = widths
  if (only === undefined || others.length > 0) throw new Error(`One narrow width is expected, found ${[...widths].join(', ')}`)
  return only
}

function shareOf(text: string): number {
  const [part = 0, whole = 1] = text.split('/').map(Number)
  return part / whole
}

// ── Numbers ───────────────────────────────────────────────────────────────────

export function codeNumbers(): CodeNumbers {
  const narrow = narrowWidth()
  const leastPanel = found(PANEL, /export const LEAST_PANEL = (\d+)/)
  const magnetReach = found(MAGNET, /export const MAGNET_REACH = (\d+)/)
  const [width, height] = [found(PANE, /export const LEAST_PANE: Size = \{ width: (\d+)/), found(PANE, /export const LEAST_PANE: Size = \{ width: \d+, height: (\d+)/)]
  const magnets = found(RESIZE, /const MAGNETS: readonly number\[\] = \[([^\]]+)\]/)
  return {
    narrow,
    leastPanel: Number(leastPanel),
    magnetReach: Number(magnetReach),
    magnets: magnets.split(',').map(shareOf),
    list: [
      { title: 'Narrow', value: `${narrow} px`, text: 'Under this width a card puts its parts under each other. A condition in CSS cannot read a variable, so the number stands in every condition, and a test keeps it one number.', file: 'recipes/*.css' },
      { title: 'Least panel', value: `${leastPanel} px`, text: 'A panel of a splitter is never narrower, unless you say so.', file: PANEL },
      { title: 'Least leaf', value: `${width} × ${height} px`, text: 'A pane in the leaves is never smaller.', file: PANE },
      { title: 'Magnets', value: magnets, text: 'The shares where an edge of a leaf catches.', file: RESIZE },
      { title: 'Reach of a magnet', value: `${magnetReach} px`, text: 'How far from the share it starts to pull.', file: MAGNET },
    ],
  }
}

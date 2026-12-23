import { expect, test } from 'vitest'
import { readSpecification } from '../specification'
import { readThresholdNames } from './block-table'
import { findLongBlocks, findLooseValues, findWithoutPrefix, readThresholds } from './block-values'
import { findSources } from './sources'

const BLOCKS = findSources(/^blocks\/.+\.css$/)

const [layout = { path: '', text: '' }] = findSources(/^pillars\/layout\/layout\.css$/)
const names = readThresholdNames(readSpecification())
const thresholds = readThresholds(layout, names)

function judge(declarations: string): string[] {
  return findLooseValues({ path: 'x.css', text: `i {\n${declarations}\n}` }, thresholds).map((problem) => problem.replace(/^x\.css:\d+: /, ''))
}

test('a block takes every number, color, time and curve from the pillars', () => {
  expect(BLOCKS.flatMap((source) => findLooseValues(source, thresholds))).toEqual([])
})

test.each([
  ['padding: 8px;', 'padding has the length 8px'],
  ['gap: 0.5rem;', 'gap has the length 0.5rem'],
  ['margin-block-start: calc(2cap - 1lh);', 'margin-block-start has the length 2cap'],
  ['inline-size: calc(100% - 12px);', 'inline-size has the length 12px'],
  ['inline-size: 33%;', 'inline-size has the share 33%'],
  ['transition: opacity 150ms;', 'transition has the time 150ms'],
  ['transition-delay: .2s;', 'transition-delay has the time .2s'],
  ['transition-timing-function: ease-in-out;', 'transition-timing-function has the curve ease-in-out'],
  ['transition-timing-function: cubic-bezier(1, 0, 0, 1);', 'transition-timing-function has the curve cubic-bezier()'],
  ['color: #fff;', 'color has the color #fff'],
  ['color: oklch(from var(--ts-color-ink) l c h);', 'color has the color oklch()'],
  ['border: 1px solid White;', 'border has the color White'],
  ['background: CanvasText;', 'background has the color CanvasText'],
  ['opacity: 0.5;', 'opacity has the number 0.5'],
  ['font-weight: 600;', 'font-weight has the number 600'],
  ['--_lift: 3;', '--_lift has the number 3'],
  ['--_lift: 2;', '--_lift has the number 2'],
  ['inline-size: calc(var(--ts-own-size) * 2.5);', 'inline-size has the number 2.5'],
  ['--_wide: calc(var(--ts-own-size) / 22);', '--_wide has the number 22'],
  ['font-size: calc(var(--ts-own-size) * 3 / 8);', 'font-size has the number 3'],
  ['min-block-size: calc(4 * 1lh);', 'min-block-size has the number 4'],
  ['rotate: 45deg;', 'rotate has the angle 45deg'],
  ['rotate: 0.3turn;', 'rotate has the length 0.3turn'],
])('%s is found in a block', (declaration, problem) => {
  expect(judge(declaration)).toContain(problem)
})

test('formulas over the pillars, halves, wholes and the height of the text stay', () => {
  const allowed = [
    'margin-block-start: round((1cap - 1lh) / 2, var(--ts-size-pixel));',
    'inset: calc(var(--ts-fit-seam) / -2) 50% 0 100%;',
    'grid-template-columns: minmax(0, 1fr) var(--ts-state-3);',
    'grid-column: 1 / -1;',
    'grid-area: 1 / 3;',
    'inline-size: round(down, 100%, 2 * var(--ts-size-pixel));',
    'background: color-mix(in srgb, currentcolor 50%, transparent);',
    "content: '8px #fff red';",
    'transition: opacity var(--ts-motion-out) var(--ts-motion-fade);',
    'transition-duration: 0s, var(--ts-motion-move);',
    '--_middle: calc((var(--ts-own-size) - var(--ts-own-icon)) / 2);',
    'rotate: -180deg;',
    'rotate: 1turn;',
    'opacity: 1;',
  ]
  expect(judge(allowed.join('\n'))).toEqual([])
})

test('a container query uses only the thresholds of the layout pillar', () => {
  expect(thresholds.size).toBe(names.length)
  expect([...thresholds].flatMap((times) => judge(`@container (inline-size < ${times}em) { gap: 0; }`))).toEqual([])
  expect(judge('@container (inline-size < 1em) { gap: 0; }')).toEqual(['@container (inline-size < 1em) has the threshold 1em, which the layout pillar does not have'])
  expect(judge('@media (min-width: 600px) { gap: 0; }')).toEqual(['@media (min-width: 600px) has the length 600px'])
})

test('a block says to Safari too what can be selected', () => {
  const sheet = (text: string) => ({ path: 'x.css', text: `i {\n${text}\n}` })
  expect(BLOCKS.flatMap(findWithoutPrefix)).toEqual([])
  expect(findWithoutPrefix(sheet('-webkit-user-select: none;\nuser-select: none;'))).toEqual([])
  expect(findWithoutPrefix(sheet('user-select: none;'))).toEqual(['x.css:2: user-select stands without -webkit-user-select, the only name Safari knows'])
})

test('a block and all blocks together stay short', () => {
  expect(findLongBlocks(BLOCKS)).toEqual([])
})

test('a block of 301 lines and blocks of 3001 lines together are found', () => {
  const block = (lines: number) => ({ path: `blocks/x/${lines}.css`, text: `${'i\n'.repeat(lines)}\n` })
  expect(findLongBlocks([block(301), block(300)])).toEqual(['blocks/x/301.css has 301 lines, more than 300'])
  expect(findLongBlocks([...Array.from({ length: 20 }, () => block(200)), block(1)])).toEqual(['all blocks together have 4001 lines, more than 4000'])
})

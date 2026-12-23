import { resolve } from 'node:path'
import { expect, test } from 'vitest'
import { readSpecification } from '../specification'
import { compareBlock, findMarksOfNobody } from './block-axes'
import { readBlocks, type Block } from './block-table'
import { readBlockTypes } from './block-types'
import { readSheet } from './css'
import { readMarks } from './selectors'
import { findSources, type Source } from './sources'

const SOURCE = resolve(import.meta.dirname, '../../src')
const OWN_ACCENT = 'custom'

const LATER = [
  ...['waiting', 'language'].map((thing) => `text.${thing}`),
  ...['look=number', 'share', 'paint'].map((thing) => `mark.${thing}`),
  ...['drawing', 'spectrum', 'share', 'waiting'].map((thing) => `media.${thing}`),
  ...['bar', 'corner', 'joined', 'cut'].map((thing) => `surface.${thing}`),
  ...['snap', 'count'].map((thing) => `view.${thing}`),
  ...['place=side', 'place=corner', 'place=sticky', 'align', 'stack'].map((thing) => `layer.${thing}`),
  ...['range', 'look=folder', 'look=line'].map((thing) => `pill.${thing}`),
  'track.more',
  ...['toggle', 'actions', 'panel', 'branches', 'column', 'level', 'columns', 'numeric', 'head'].map((thing) => `row.${thing}`),
  ...['grip', 'drag'].map((thing) => `split.${thing}`),
  'bar.shape',
]

const DRAWN_BY_THE_BLOCK = ['mark.look']

const SIGN_TABLE = [
  '# Klocki',
  '| Klocek | Miejsca | Osie i wartości |',
  '| --- | --- | --- |',
  '| `post` | `icon`, `label` | |',
  '| `sign` | jak `post`; treść, `end` | `look`: solid, soft, ghost, neon; `tone`: danger; `loud`; `wrap`; `lines`: liczba, all; `wide`; `place`: center, side; `size`: sm, md, lg, xl; `paint`: nazwa z B6 albo własny kolor |',
].join('\n')

const SIGN_STYLES = [
  "[data-block='sign'][data-look='solid'] { margin: 0; }",
  "[data-block='sign']:not([data-look='bright'])[data-tall] { margin: 0; }",
  "[data-block='sign'][data-tone='danger'][data-start='icon'][aria-pressed='true'] > [data-look='soft'] { margin: 0; }",
  "[data-block='sign'][data-place='side'] > [data-place='in'] { margin: 0; }",
  "[data-block='sign'][data-loud='true'], [data-block='post'] > [data-slot='icon'] { margin: 0; }",
  "[data-block='sign'] > [data-slot='bottom'] { -webkit-line-clamp: var(--ts-axis-lines); }",
].join('\n')

const pillarMarks = findSources(/^pillars\/.+\.css$/).flatMap(readMarks)
const blockMarks = findSources(/^blocks\/.+\.css$/).flatMap(readMarks)
const accents = pillarMarks.flatMap(({ attribute, value }) => (attribute === 'data-accent' && value !== undefined && value !== OWN_ACCENT ? [value] : []))
const builtBlocks = readBlocks(readSpecification(), { B6: accents })

function compare(block: Block, type: Omit<Block, 'name'>, styles: Source, later: readonly string[]): string[] {
  const variables = readSheet(styles).declarations.flatMap(({ value }) => value.match(/--ts-axis-[\w-]+/g) ?? [])
  return compareBlock(block, { type, marks: [...blockMarks, ...readMarks(styles)], variables }, pillarMarks, later)
}

test('the table, the type and the stylesheet of every built block agree', () => {
  const blocks = builtBlocks.map((block) => ({
    block,
    styles: findSources(new RegExp(`^blocks/${block.name}/${block.name}\\.css$`))[0],
    code: findSources(new RegExp(`^blocks/${block.name}/${block.name}\\.tsx$`))[0],
  }))
  const types = readBlockTypes(new Map(blocks.flatMap(({ block, code }) => (code ? [[block.name, resolve(SOURCE, code.path)]] : []))))
  const missing = blocks.filter(({ styles, code }) => !styles || !code).map(({ block }) => block.name)
  if (missing.length > 0) process.stdout.write(`${missing.length} of ${blocks.length} blocks are not built yet: ${missing.join(', ')}\n`)
  if (LATER.length > 0) process.stdout.write(`Left for later in built blocks: ${LATER.join(', ')}\n`)
  const problems = blocks.flatMap(({ block, styles }) => {
    const type = types.get(block.name)
    return type && styles ? compare(block, type, styles, LATER) : []
  })
  const isDrawn = (problem: string): boolean => DRAWN_BY_THE_BLOCK.some((axis) => problem.startsWith(`${axis}: no rule for`))
  expect(problems.filter((problem) => !isDrawn(problem))).toEqual([])
})

test('a block that asks for the look of a thing inside names an axis and a value from the table', () => {
  const strangers = findSources(/^blocks\/.+\.css$/).flatMap((source) => findMarksOfNobody(readMarks(source), builtBlocks).map((problem) => `${source.path}: ${problem}`))
  expect(strangers).toEqual([])
})

test('a value and an axis of no block are found on a thing inside', () => {
  const text = "[data-block='sign'] > [data-look='bright'], [data-block='sign'] [data-tall] + [data-look='ghost'] > [data-slot='icon'] { margin: 0; }"
  expect(findMarksOfNobody(readMarks({ path: 'blocks/sign/sign.css', text }), readBlocks(SIGN_TABLE))).toEqual(["no block has data-look='bright'", 'no block has data-tall'])
})

test('every way a block can leave the table is found', () => {
  const [, sign] = readBlocks(SIGN_TABLE, { B6: ['red', 'blue'] })
  const type = readBlockTypes(new Map([['sign', resolve(import.meta.dirname, 'fixtures/sign.tsx')]])).get('sign')
  if (!sign || !type) throw new Error('The fixture has no block')
  const styles = { path: 'blocks/sign/sign.css', text: SIGN_STYLES }
  expect(compare(sign, type, styles, ['sign.wide', 'sign.loud', 'sign.look=neon', 'sign.shade'])).toEqual([
    'sign.label: the place is in the table and the type, but not in the stylesheet',
    'sign.end: the place is in the table, but not in the type and the stylesheet',
    'sign.corner: the place is in the type, but not in the table and the stylesheet',
    'sign.bottom: the place is in the stylesheet, but not in the table and the type',
    'sign.wrap: the axis is in the table and the type, but not in the stylesheet',
    'sign.paint: the axis is in the table and the type, but not in the stylesheet',
    'sign.shade: the axis is in the type, but not in the table and the stylesheet',
    'sign.tall: the axis is in the stylesheet, but not in the table and the type',
    'sign.look: the stylesheet knows bright, the table does not',
    'sign.look: no rule for soft, ghost; only one value may be the look without a rule',
    'sign.tone: the table takes danger, the type takes danger, success',
    'sign.loud: the stylesheet knows true, the table does not',
    'sign.paint=blue: the value is in the table, but not in the type and the stylesheet',
    'sign.loud: the stylesheet has it, so take it off the list of later things',
    'sign.shade: the stylesheet has it, so take it off the list of later things',
  ])
})

test('an axis with an unknown word stops the test', () => {
  expect(() => readBlocks(SIGN_TABLE.replace('liczba', 'długość'))).toThrow('this test does not know the words długość')
})

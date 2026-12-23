import { resolve } from 'node:path'
import { expect, test } from 'vitest'
import { readSpecification } from '../specification'
import { compareBlock } from './block-axes'
import { readBlocks, type Block } from './block-table'
import { readBlockTypes } from './block-types'
import { readSheet } from './css'
import { readMarks } from './selectors'
import { findSources, type Source } from './sources'

const SOURCE = resolve(import.meta.dirname, '../../src')
const LATER = ['text.input', 'text.waiting', 'text.language']

const SIGN_TABLE = [
  '# Klocki',
  '| Klocek | Miejsca | Osie i wartości |',
  '| --- | --- | --- |',
  '| `sign` | treść, `icon`, `end` | `look`: solid, soft, ghost; `tone`: danger; `loud`; `wrap`; `lines`: liczba; `wide`; `place`: center, side; `size`: sm, md, lg, xl |',
].join('\n')

const SIGN_STYLES = [
  "[data-block='sign'][data-look='solid'] { margin: 0; }",
  "[data-block='sign']:not([data-look='bright'])[data-tall] { margin: 0; }",
  "[data-block='sign'][data-tone='danger'][aria-pressed='true'] > [data-slot='icon'] { margin: 0; }",
  "[data-block='sign'][data-place='side'] > [data-place='in'] { margin: 0; }",
  "[data-block='sign'][data-loud='true'] { margin: 0; }",
  "[data-block='sign'] > [data-slot='bottom'] { -webkit-line-clamp: var(--ts-axis-lines); }",
].join('\n')

const pillarMarks = findSources(/^pillars\/.+\.css$/).flatMap(readMarks)
const blockMarks = findSources(/^blocks\/.+\.css$/).flatMap(readMarks)

function compare(block: Block, type: Omit<Block, 'name'>, styles: Source, later: readonly string[]): string[] {
  const variables = readSheet(styles).declarations.flatMap(({ value }) => value.match(/--ts-axis-[\w-]+/g) ?? [])
  return compareBlock(block, { type, marks: [...blockMarks, ...readMarks(styles)], variables }, pillarMarks, later)
}

test('the table, the type and the stylesheet of every built block agree', () => {
  const blocks = readBlocks(readSpecification()).map((block) => ({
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
  expect(problems).toEqual([])
})

test('every way a block can leave the table is found', () => {
  const [sign] = readBlocks(SIGN_TABLE)
  const type = readBlockTypes(new Map([['sign', resolve(import.meta.dirname, 'fixtures/sign.tsx')]])).get('sign')
  if (!sign || !type) throw new Error('The fixture has no block')
  const styles = { path: 'blocks/sign/sign.css', text: SIGN_STYLES }
  expect(compare(sign, type, styles, ['sign.wide', 'sign.loud'])).toEqual([
    'sign.end: the place is in the table, but not in the type and the stylesheet',
    'sign.corner: the place is in the type, but not in the table and the stylesheet',
    'sign.bottom: the place is in the stylesheet, but not in the table and the type',
    'sign.wrap: the axis is in the table and the type, but not in the stylesheet',
    'sign.shade: the axis is in the type, but not in the table and the stylesheet',
    'sign.tall: the axis is in the stylesheet, but not in the table and the type',
    'sign.look: the stylesheet knows bright, the table does not',
    'sign.look: no rule for soft, ghost; only one value may be the look without a rule',
    'sign.tone: the table takes danger, the type takes danger, success',
    'sign.loud: the stylesheet knows true, the table does not',
    'sign.loud: this is started, so take it off the list of later things',
  ])
})

test('an axis with an unknown word stops the test', () => {
  expect(() => readBlocks(SIGN_TABLE.replace('liczba', 'długość'))).toThrow('this test does not know the words długość')
})

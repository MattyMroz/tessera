import { expect, test } from 'vitest'
import { CHOICES, THEME } from '../../src/theme/choices'
import { readSpecification } from '../specification'
import { readBlocks } from './block-table'
import { CONTENTS, findForeignSelectors, findSharedParts, findStrayParts, MECHANISM, STATES } from './selectors'
import { findSources } from './sources'

const blocks = readBlocks(readSpecification())
const names = new Set(blocks.map(({ name }) => name))
const axes = blocks.flatMap((block) => [...block.axes.keys()].map((axis) => `data-${axis}`))
const wordsOfBlocks = { attributes: new Set([...MECHANISM, ...STATES, ...CONTENTS, ...axes]), blocks: names }
const choices = [...Object.keys(CHOICES).map((axis) => `data-${axis}`), THEME.holdAttribute]
const wordsOfPillars = { attributes: new Set([...MECHANISM, ...choices]), blocks: names }

function judge(selector: string): string[] {
  return findForeignSelectors({ path: 'blocks/box/box.css', text: `${selector} { margin: 0; }` }, wordsOfBlocks).map((problem) => problem.replace('blocks/box/box.css:1: a selector has ', ''))
}

test('selectors of blocks know only blocks, places, axes and states', () => {
  expect(findSources(/^blocks\/.+\.css$/).flatMap((source) => findForeignSelectors(source, wordsOfBlocks))).toEqual([])
})

test('every word about the content of a block is written by a block and read by a stylesheet', () => {
  const code = findSources(/^blocks\/.+\.tsx$/).map(({ text }) => text).join('\n')
  const styles = findSources(/^blocks\/.+\.css$/).map(({ text }) => text).join('\n')
  expect([...CONTENTS].filter((word) => !code.includes(word) || !styles.includes(`[${word}`))).toEqual([])
})

test('every part that a block draws for itself has a rule, and every rule has its part', () => {
  expect(findStrayParts(findSources(/^blocks\/.+\.css$/), findSources(/^blocks\/.+(?<!\.demo)\.tsx$/))).toEqual([])
})

test('a rule that names no block starts at a part that only one block draws', () => {
  expect(findSharedParts(findSources(/^blocks\/.+\.css$/), findSources(/^blocks\/.+(?<!\.demo)\.tsx$/))).toEqual([])
})

test('a part of two blocks that a rule names without its block is found', () => {
  const styles = [{ path: 'blocks/row/row.css', text: "[data-part='empty'], [data-part='rows'] > [data-part='empty'], [data-block='row'] > [data-part='line'] { margin: 0; }" }]
  const code = [
    { path: 'blocks/row/row.tsx', text: '<i data-part="rows"><i data-part="empty" /><i data-part="line" /></i>' },
    { path: 'blocks/mark/mark.tsx', text: '<i data-part="empty" /><i data-part="line" />' },
  ]
  expect(findSharedParts(styles, code)).toEqual(['blocks/row/row.css: a selector starts at the part empty, which row and mark draw'])
})

test('a part without a rule and a rule without its part are found', () => {
  const styles = [
    { path: 'blocks/pill/pill.css', text: "[data-block='pill'] [data-part='frame'] { margin: 0; }" },
    { path: 'blocks/view/view.css', text: "[data-block='pill'] > [data-part='body'] > [data-block='view'] > [data-part='bar'], i { margin: 0; }" },
  ]
  const code = [
    { path: 'blocks/pill/pill.tsx', text: '<i data-part="fill" />' },
    { path: 'blocks/view/view.tsx', text: "const BAR = { 'data-part': 'bar' }" },
  ]
  expect(findStrayParts(styles, code)).toEqual([
    'pill.fill: the block draws this part, but no stylesheet knows it',
    'pill.frame: a stylesheet knows this part, but the block does not draw it',
    'pill.body: a stylesheet knows this part, but the block does not draw it',
  ])
})

test('selectors of pillars know only the choices of the application and the place', () => {
  expect(findSources(/^pillars\/.+\.css$/).flatMap((source) => findForeignSelectors(source, wordsOfPillars))).toEqual([])
})

test.each([
  ["[data-block='box']:has([data-slot='icon'])", ':has()'],
  ["[data-block='box'][data-menu]", 'the attribute data-menu'],
  ["[data-block='box'][type='button']", 'the attribute type'],
  ["[data-block='button']", 'the block button'],
  ["[data-block='box'] > button", 'the name button'],
  ["[data-block='box']:not(.menu)", 'the name .menu'],
  ['#calendar', 'the name #calendar'],
])('%s is found', (selector, problem) => {
  expect(judge(selector)).toContain(problem)
})

test('places, axes, states and glyphs stay', () => {
  const selectors = [
    "[data-block='pill'][data-look='hover'] ~ *",
    "[data-block='box'][data-busy]:is(:hover, [aria-pressed='true']):not(:disabled, [aria-disabled='true'])",
    "[data-block='track'] > [data-place='in'] > :nth-child(2n + 1)::after",
    "[data-block='box'] > [data-slot='icon'] > svg",
    '&:focus-visible',
  ]
  expect(selectors.flatMap(judge)).toEqual([])
})

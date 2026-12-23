import { expect, test } from 'vitest'
import { readSpecification } from '../specification'
import { readBlocks } from './block-table'
import { findForeignSelectors, MECHANISM, STATES } from './selectors'
import { findSources } from './sources'

const CHOICES = ['mode', 'accent', 'corners', 'size', 'motion', 'motion-hold', 'platform']

const blocks = readBlocks(readSpecification())
const names = new Set(blocks.map(({ name }) => name))
const axes = blocks.flatMap((block) => [...block.axes.keys()].map((axis) => `data-${axis}`))
const wordsOfBlocks = { attributes: new Set([...MECHANISM, ...STATES, ...axes]), blocks: names }
const wordsOfPillars = { attributes: new Set([...MECHANISM, ...CHOICES.map((choice) => `data-${choice}`)]), blocks: names }

function judge(selector: string): string[] {
  return findForeignSelectors({ path: 'blocks/box/box.css', text: `${selector} { margin: 0; }` }, wordsOfBlocks).map((problem) => problem.replace('blocks/box/box.css:1: a selector has ', ''))
}

test('selectors of blocks know only blocks, places, axes and states', () => {
  expect(findSources(/^blocks\/.+\.css$/).flatMap((source) => findForeignSelectors(source, wordsOfBlocks))).toEqual([])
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

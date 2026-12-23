import { expect, test } from 'vitest'
import { readSpecification } from '../specification'
import { readBlocks } from './block-table'
import { SOURCES } from './sources'
import { findSharedVariables, findUndefinedVariables } from './variables'

const OWN_ACCENT = '--ts-in-accent'

const axes = readBlocks(readSpecification()).flatMap(({ axes: own }) => [...own.keys()].map((axis) => `--ts-axis-${axis}`))
const written = new Set([OWN_ACCENT, ...axes])

test('every variable that is used exists', () => {
  expect(findUndefinedVariables(SOURCES, written)).toEqual([])
})

test('every public variable stands in one pillar, under its name', () => {
  expect(findSharedVariables(SOURCES)).toEqual([])
})

test('a wrong name, a name of nobody and a private name of another file are found', () => {
  const sources = [
    { path: 'pillars/size/size.css', text: ':root {\n  --ts-size-cell: 32px;\n  --_ts-size-step: 32;\n}' },
    { path: 'blocks/box/box.css', text: 'i {\n  --_side: 0;\n  width: var(--ts-size-cel);\n  height: calc(var(--_side) + var(--_ts-size-step));\n}' },
    { path: 'blocks/box/box.tsx', text: "read('--ts-size-cell')\nread('--ts-size-sell')\nconst style = { width: 'var(--ts-axis-lines)' }" },
  ]
  expect(findUndefinedVariables(sources, new Set())).toEqual([
    'blocks/box/box.css:3: --ts-size-cel is used, but no pillar declares it',
    'blocks/box/box.css:4: --_ts-size-step is used, but this file does not declare it',
    'blocks/box/box.tsx:2: --ts-size-sell is used, but no pillar declares it',
    'blocks/box/box.tsx:3: --ts-axis-lines is used, but no pillar declares it',
  ])
  expect(findUndefinedVariables(sources.slice(2), new Set(['--ts-axis-lines', '--ts-size-cell', '--ts-size-sell']))).toEqual([])
})

test('a variable in two pillars, in the wrong pillar and in a block is found', () => {
  const sources = [
    { path: 'pillars/size/size.css', text: '@property --ts-size-cell {\n  inherits: true;\n}\n:root {\n  --ts-size-cell: 32px;\n  --ts-own-ground: red;\n}' },
    { path: 'pillars/fit/fit.css', text: ':root {\n  --ts-size-cell: 24px;\n  --ts-fit-near: 8px;\n}' },
    { path: 'blocks/box/box.css', text: 'i {\n  --ts-fit-near: 0;\n  --ts-own-ground: blue;\n  --_near: 0;\n}' },
  ]
  expect(findSharedVariables(sources)).toEqual([
    '--ts-size-cell is declared in 2 pillars: size, fit',
    '--ts-size-cell is declared in pillars/fit/fit.css, which is not its pillar',
    '--ts-fit-near is declared in blocks/box/box.css, which is not its pillar',
  ])
})

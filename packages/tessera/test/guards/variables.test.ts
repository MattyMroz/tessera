import { expect, test } from 'vitest'
import { readSpecification } from '../specification'
import { readBlocks } from './block-table'
import { SOURCES } from './sources'
import { findSharedVariables, findUndefinedVariables } from './variables'

const written = new Set(readBlocks(readSpecification()).flatMap(({ axes }) => [...axes.keys()].map((axis) => `--ts-axis-${axis}`)))

test('every variable that is used exists', () => {
  expect(findUndefinedVariables(SOURCES, written)).toEqual([])
})

test('every public variable stands in one pillar, under its name', () => {
  expect(findSharedVariables(SOURCES)).toEqual([])
})

test('a wrong name, a name of nobody and a private name of a pillar are found', () => {
  const sources = [
    { path: 'pillars/size/size.css', text: ':root {\n  --ts-size-cell: 32px;\n  --_ts-size-step: 32;\n}' },
    { path: 'pillars/fit/fit.css', text: ':root {\n  --ts-fit-near: var(--_ts-size-step);\n}' },
    { path: 'blocks/cell/cell.css', text: 'i {\n  padding: var(--_side) var(--_sied);\n}' },
    { path: 'blocks/box/box.css', text: 'i {\n  --_side: 0;\n  width: var(--ts-size-cel);\n  height: calc(var(--_side) + var(--_ts-size-step));\n}' },
    { path: 'blocks/box/box.tsx', text: "read('--ts-size-cell')\nread('--ts-size-sell')\nconst style = { width: 'var(--ts-axis-lines)' }" },
    { path: 'blocks/row/row.tsx', text: 'const style = { width: `var(--ts-size-${size})`, gap: `var(--ts-gap-${gap})` }' },
  ]
  expect(findUndefinedVariables(sources, new Set())).toEqual([
    'pillars/fit/fit.css:2: --_ts-size-step is used, but this pillar does not declare it',
    'blocks/cell/cell.css:2: --_sied is used, but no block declares it',
    'blocks/box/box.css:3: --ts-size-cel is used, but no pillar declares it',
    'blocks/box/box.css:4: --_ts-size-step is used, but no block declares it',
    'blocks/box/box.tsx:2: --ts-size-sell is used, but no pillar declares it',
    'blocks/box/box.tsx:3: --ts-axis-lines is used, but no pillar declares it',
    'blocks/row/row.tsx:1: --ts-gap- is used, but no pillar declares it',
  ])
  expect(findUndefinedVariables(sources.slice(4, 5), new Set(['--ts-axis-lines', '--ts-size-cell', '--ts-size-sell']))).toEqual([])
})

test('a variable in two pillars, in the wrong pillar and in a block is found', () => {
  const sources = [
    { path: 'pillars/size/size.css', text: '@property --ts-size-cell {\n  inherits: true;\n}\n:root {\n  --ts-size-cell: 32px;\n  --ts-own-ground: red;\n}' },
    { path: 'pillars/fit/fit.css', text: ':root {\n  --ts-size-cell: 24px;\n  --ts-fit-near: 8px;\n}' },
    { path: 'blocks/box/box.css', text: 'i {\n  --ts-fit-near: 0;\n  --ts-own-ground: blue;\n  --_near: 0;\n}' },
    { path: 'blocks/view/view.css', text: '@keyframes fade {\n  to {\n    --ts-size-cell: 0;\n  }\n}' },
  ]
  expect(findSharedVariables(sources)).toEqual([
    '--ts-size-cell is declared in 2 pillars: size, fit',
    '--ts-size-cell is declared in pillars/fit/fit.css, which is not its pillar',
    '--ts-fit-near is declared in blocks/box/box.css, which is not its pillar',
  ])
})

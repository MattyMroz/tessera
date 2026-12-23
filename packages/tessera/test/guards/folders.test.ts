import { expect, test } from 'vitest'
import { readSpecification } from '../specification'
import { readBlocks } from './block-table'
import { findFolderProblems, findImportProblems, findUnknownFolders, readFolderRules } from './folders'
import { findSources, PATHS } from './sources'

const STYLESHEET = /^(?:pillars|blocks)\/.+\.css$/

const text = readSpecification()
const rules = readFolderRules(text)
const pillars = [...text.matchAll(/^## \d+\. .+ \(`(\w+)`\)$/gm)].flatMap(([, name]) => name ?? [])
const blocks = readBlocks(text).map(({ name }) => name)

const BUILT_BLOCKS = ['cell', 'box', 'group', 'mark', 'ring', 'text'].map((name) => `blocks/${name}`)
const BUILT_ELEMENTS = ['button', 'group', 'heading', 'icon', 'link', 'spinner', 'tessera', 'text'].map((name) => `components/${name}`)

const LATER: Readonly<Record<string, readonly string[]>> = {
  '.doc.ts': [...pillars.map((name) => `pillars/${name}`), ...BUILT_BLOCKS, ...BUILT_ELEMENTS],
  '.demo.tsx': [...pillars.filter((name) => name !== 'fit').map((name) => `pillars/${name}`), ...BUILT_BLOCKS.filter((path) => path !== 'blocks/text'), 'components/tessera'],
  '.spec.ts': BUILT_ELEMENTS.filter((path) => path !== 'components/button'),
}

test('every folder of a pillar, a block and an element has the files of the table', () => {
  const later = Object.entries(LATER).flatMap(([ending, folders]) => folders.map((folder) => `${folder}/${folder.split('/')[1]}${ending}`))
  for (const [ending, folders] of Object.entries(LATER)) process.stdout.write(`Left for later: ${ending} of ${folders.join(', ')}\n`)
  expect(findFolderProblems(PATHS, rules, later)).toEqual([])
})

test('the folders of pillars and blocks are the ones the specification names', () => {
  expect(findUnknownFolders(PATHS, pillars, blocks)).toEqual([])
})

test('a pillar without a folder, an eleventh pillar and an unknown block are found', () => {
  const paths = ['pillars/size/size.css', 'pillars/space/space.css', 'blocks/box/box.css', 'blocks/card/card.css']
  expect(findUnknownFolders(paths, ['size', 'fit'], ['box', 'row'])).toEqual([
    'pillars/fit: the specification has this pillar, the disk does not',
    'pillars/space: the specification does not know this folder',
    'blocks/card: the specification does not know this folder',
  ])
})

test('a missing, a forbidden, a strange and a misplaced file are found', () => {
  const button = ['tsx', 'doc.ts', 'demo.tsx'].map((ending) => `components/button/button.${ending}`)
  const paths = [
    ...button,
    'components/button/button-press.ts',
    'components/button/button-press.test.ts',
    'components/button/helpers.ts',
    'components/button/parts/icon.tsx',
    'components/index.ts',
    'pillars/size/size.css',
    'pillars/size/size.tsx',
    'pillars/size/scale.ts',
    'blocks/box/box.test.ts',
    'behavior/lib/drag.ts',
  ]
  expect(findFolderProblems(paths, rules, ['components/button/button.tsx', 'pillars/size/size.doc.ts', 'pillars/size/size.demo.tsx'])).toEqual([
    'components/button/helpers.ts: a file and a folder are named after what they do',
    'components/button/parts/icon.tsx: this file does not stand in components/<name>/',
    'components/index.ts: this file does not stand in components/<name>/',
    'pillars/size/size.tsx: the table has no .tsx here',
    'pillars/size/scale.ts: the table does not know this file',
    'blocks/box/box.test.ts: the table has no .test.ts here',
    'behavior/lib/drag.ts: a file and a folder are named after what they do',
    'blocks/box/box.css: this file is missing',
    'blocks/box/box.tsx: this file is missing',
    'blocks/box/box.doc.ts: this file is missing',
    'blocks/box/box.demo.tsx: this file is missing',
    'components/button/button.spec.ts: this file is missing',
    'components/button/button.tsx: this file is written, so take it off the list of later files',
  ])
})

test('the entry of the styles imports every stylesheet on the disk, in the order of the floors', () => {
  const [entry = { path: '', text: '' }] = findSources(/^tessera\.css$/)
  expect(findImportProblems(entry, PATHS.filter((path) => STYLESHEET.test(path)))).toEqual([])
})

test('a forgotten, a doubled, a dead and a misplaced import are found', () => {
  const lines = ["@import './blocks/box/box.css';", "@import './layers.css';", "@import './pillars/size/size.css';", "@import './pillars/size/size.css';", 'i { margin: 0; }']
  expect(findImportProblems({ path: 'tessera.css', text: lines.join('\n') }, ['pillars/size/size.css', 'pillars/fit/fit.css'])).toEqual([
    'the entry of the styles has something besides imports',
    'the imports do not go from the layers through the fonts and the pillars to the blocks',
    './pillars/fit/fit.css: nothing imports this stylesheet',
    './blocks/box/box.css: this import has no stylesheet on the disk',
    './pillars/size/size.css: this import stands twice',
  ])
})

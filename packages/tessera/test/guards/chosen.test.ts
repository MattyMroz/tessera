import { expect, test } from 'vitest'
import { CHOSEN_BY } from '../../src/behavior/sliding/look'
import { findChosenProblems } from './chosen'
import { findSources } from './sources'

const STYLE_OF_THINGS = 'blocks/cell/cell.css'

test('the styles and the scripts agree on what is chosen', () => {
  expect(findChosenProblems(findSources(/^blocks\/.+\.css$/), CHOSEN_BY, STYLE_OF_THINGS)).toEqual([])
})

test('a state that only one side knows is found', () => {
  const sheets = [
    { path: 'blocks/box/box.css', text: "[data-block='box'][aria-checked='true'] { margin: 0; }" },
    { path: 'blocks/row/row.css', text: "\n[data-block='row']:is([aria-current='page'], [aria-checked='true']) { margin: 0; }" },
  ]
  expect(findChosenProblems(sheets, ["[aria-checked='true']", "[aria-current]:where(:not([aria-current='false']))"], 'blocks/box/box.css')).toEqual([
    "blocks/row/row.css:2: [aria-current='page'] is a chosen thing for the style and not for the scripts",
    "blocks/box/box.css: [aria-current]:where(:not([aria-current='false'])) is a chosen thing for the scripts and not for the style",
  ])
})

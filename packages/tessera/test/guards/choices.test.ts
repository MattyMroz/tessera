import { expect, test } from 'vitest'
import { THEME } from '../../src/theme/choices'
import { findChoiceProblems } from './choices'
import { readMarks } from './selectors'
import { findSources } from './sources'

const NOT_A_CHOICE = ['size=xs', 'accent=custom']

test('the choices of the application are the ones the pillars know', () => {
  expect(findChoiceProblems(THEME, findSources(/^pillars\/.+\.css$/).flatMap(readMarks), NOT_A_CHOICE)).toEqual([])
})

test('a choice without a pillar and a pillar without a choice are found', () => {
  const text = "[data-mode='dark'], [data-mode='dim'], [data-size='xs'], [data-size='sm'] { margin: 0; }"
  const theme = { choices: { mode: ['light', 'dark'], size: ['sm', 'md', 'lg'] }, defaults: { size: 'md' } }
  expect(findChoiceProblems(theme, readMarks({ path: 'pillars/size/size.css', text }), NOT_A_CHOICE)).toEqual([
    'mode: the pillars know dim, the choices do not',
    'mode: the choices have light, no pillar does',
    'size: the choices have lg, no pillar does',
  ])
})

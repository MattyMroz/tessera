import { expect, test } from 'vitest'
import { CUT_PLACES } from '../../src/behavior/tip/find-cut-text'
import { findUnreadPlaces } from './cut-places'
import { findSources } from './sources'

const LEAVING = "[data-part='gone']"

test('the tooltip looks at every place that cuts its words', () => {
  expect(findUnreadPlaces(findSources(/^blocks\/.+\.css$/), [...CUT_PLACES, LEAVING])).toEqual([])
})

test('a place that the tooltip does not know is found in any branch of a selector', () => {
  const text = [
    "[data-block='row'] > [data-slot='label'] { text-overflow: ellipsis; }",
    ":is([data-block='row'] :is([data-slot='label'], [data-part='words']), [data-part='title'] > b)[data-lines] { -webkit-line-clamp: 2; }",
  ].join('\n')
  expect(findUnreadPlaces([{ path: 'blocks/row/row.css', text }], ["[data-slot='label']"])).toEqual([
    "blocks/row/row.css:2: [data-part='words'][data-lines] cuts its words, but the tooltip never looks there",
    'blocks/row/row.css:2: b[data-lines] cuts its words, but the tooltip never looks there',
  ])
})

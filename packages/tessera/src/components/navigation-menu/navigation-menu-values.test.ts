import { expect, it } from 'vitest'
import { betweenItemAndPanel, headingToPanel, wayBetween } from './navigation-menu-values'

const PANEL = { left: 100, top: 80, width: 400, height: 200 }
const ITEM = { left: 120, top: 20, width: 90, height: 28 }

it.each([
  ['straight down', { x: 160, y: 40 }, { x: 160, y: 50 }, true],
  ['down and across the next item', { x: 160, y: 40 }, { x: 190, y: 46 }, true],
  ['along the bar', { x: 160, y: 40 }, { x: 190, y: 40 }, false],
  ['down, past the end of the panel', { x: 460, y: 40 }, { x: 480, y: 44 }, false],
  ['up', { x: 160, y: 60 }, { x: 160, y: 50 }, false],
  ['down beside the panel', { x: 40, y: 100 }, { x: 44, y: 120 }, false],
])('reads a pointer going %s', (_name, from, to, heading) => {
  expect(headingToPanel(from, to, PANEL, 'bottom')).toBe(heading)
})

it('reads a pointer going up to a panel above the bar', () => {
  const above = { left: 100, top: 0, width: 400, height: 200 }
  expect(headingToPanel({ x: 160, y: 260 }, { x: 190, y: 250 }, above, 'top')).toBe(true)
  expect(headingToPanel({ x: 160, y: 250 }, { x: 160, y: 260 }, above, 'top')).toBe(false)
})

it.each([
  [{ x: 160, y: 60 }, true],
  [{ x: 300, y: 60 }, false],
  [{ x: 160, y: 10 }, false],
])('takes the point %o for the gap under the open item: %s', (point, inside) => {
  expect(betweenItemAndPanel(point, ITEM, PANEL)).toBe(inside)
})

it('tells which way the panel goes along the bar', () => {
  const items = ['product', 'learn', 'company']
  expect(wayBetween(items, 'product', 'company')).toBe('forward')
  expect(wayBetween(items, 'company', 'learn')).toBe('backward')
  expect(wayBetween(items, null, 'learn')).toBeNull()
  expect(wayBetween(items, 'learn', null)).toBeNull()
})

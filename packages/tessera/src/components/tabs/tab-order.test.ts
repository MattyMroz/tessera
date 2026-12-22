import { describe, expect, it } from 'vitest'
import { heirOf, wayInto } from './tab-order'

const FILES = ['page', 'theme', 'readme', 'config']

describe('heirOf', () => {
  it.each([
    ['the next tab after a closed one in the middle', ['page', 'readme', 'config'], 'theme', 'readme'],
    ['the previous tab after the closed last one', ['page', 'theme', 'readme'], 'config', 'readme'],
    ['the next tab that is still open and enabled', ['page', 'config'], 'theme', 'config'],
    ['the previous tab when no later one is left', ['page'], 'theme', 'page'],
  ])('hands over to %s', (_, open, gone, heir) => {
    expect(heirOf(FILES, open, gone)).toBe(heir)
  })

  it.each([
    ['no tab is left', [], 'theme'],
    ['the tab was never in the list', FILES, 'log'],
    ['nothing was lost', FILES, undefined],
  ])('hands over to nobody when %s', (_, open, gone) => {
    expect(heirOf(FILES, open, gone)).toBeUndefined()
  })
})

describe('wayInto', () => {
  it.each([
    ['stays when the tab is in view', 40, 140, 0],
    ['moves on until the tab ends one edge before the end of the list', 250, 350, 70],
    ['moves back until the tab starts one edge after the start of the list', -60, 40, -80],
    ['shows the start of a tab wider than the list', 100, 500, 80],
  ])('%s', (_, start, end, way) => {
    expect(wayInto(start, end, 300, 20)).toBe(way)
  })
})

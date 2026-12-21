import { describe, expect, it } from 'vitest'
import { foldPath, SHOWN_LEVELS } from './breadcrumb-path'

const LEVELS = ['Home', 'Projects', 'Site', 'Drafts', 'Spring', 'Cover']

describe('folded path', () => {
  it('leaves a path alone when it fits', () => {
    expect(foldPath(LEVELS.slice(0, 4), SHOWN_LEVELS)).toEqual({ head: LEVELS.slice(0, 4), folded: [], tail: [] })
    expect(foldPath([], SHOWN_LEVELS)).toEqual({ head: [], folded: [], tail: [] })
  })

  it('keeps the first level, the parent and the page, and folds the middle', () => {
    expect(foldPath(LEVELS, SHOWN_LEVELS)).toEqual({ head: ['Home'], folded: ['Projects', 'Site', 'Drafts'], tail: ['Spring', 'Cover'] })
  })

  it('keeps the page last even in the smallest room', () => {
    expect(foldPath(LEVELS, 3)).toEqual({ head: ['Home'], folded: LEVELS.slice(1, 5), tail: ['Cover'] })
    expect(foldPath(LEVELS, 2)).toEqual({ head: [], folded: LEVELS.slice(0, 5), tail: ['Cover'] })
    expect(foldPath(LEVELS, 0)).toEqual(foldPath(LEVELS, 2))
  })

  it('never folds a single level and never loses one', () => {
    for (let shown = 2; shown <= 6; shown++) {
      for (let count = 0; count <= LEVELS.length; count++) {
        const levels = LEVELS.slice(0, count)
        const { head, folded, tail } = foldPath(levels, shown)
        expect([...head, ...folded, ...tail]).toEqual(levels)
        expect(folded).not.toHaveLength(1)
      }
    }
  })
})

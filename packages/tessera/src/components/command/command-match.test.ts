import { describe, expect, it } from 'vitest'
import { folded, optionsIn, pagesAt, recentFirst, rowsShown, searchGroups, type CommandGroup, type CommandPage } from './command-match'

const PEOPLE: CommandPage = { title: 'Assign', back: 'Back', placeholder: 'Name', groups: [{ options: [{ id: 'ada', label: 'Ada' }] }] }

const GROUPS: readonly CommandGroup[] = [
  {
    label: 'Chapter',
    options: [
      { id: 'new', label: 'New chapter', words: 'add create' },
      { id: 'pdf', label: 'Export as PDF' },
      { id: 'open', label: 'Open a chapter' },
    ],
  },
  {
    label: 'Page',
    options: [
      { id: 'clean', label: 'Clean the page' },
      { id: 'assign', label: 'Assign a reviewer', page: PEOPLE },
    ],
  },
]

function ids(groups: readonly CommandGroup[]): string[][] {
  return groups.map(({ options }) => options.map(({ id }) => id))
}

describe('command search', () => {
  it('returns the same groups for an empty query and for one without a letter or a digit', () => {
    expect(searchGroups(GROUPS, '')).toBe(GROUPS)
    expect(searchGroups(GROUPS, ' - ')).toBe(GROUPS)
  })

  it('puts the beginning of a name before the beginning of a word and drops groups without a match', () => {
    expect(ids(searchGroups(GROUPS, 'chapter'))).toEqual([['new', 'open', 'pdf']])
    expect(ids(searchGroups(GROUPS, 'cl'))).toEqual([['clean']])
    expect(ids(searchGroups(GROUPS, 'a'))[0]?.[0]).toBe('assign')
  })

  it('wants every word of the query, in any order', () => {
    expect(ids(searchGroups(GROUPS, 'pdf export'))).toEqual([['pdf']])
    expect(searchGroups(GROUPS, 'pdf page')).toEqual([])
  })

  it('finds an option by its extra words and by the name of its group', () => {
    expect(ids(searchGroups(GROUPS, 'create'))).toEqual([['new']])
    expect(ids(searchGroups(GROUPS, 'page'))).toEqual([['clean', 'assign']])
  })

  it('ignores case, accents and the Polish crossed l', () => {
    expect(folded('Żółta ŁÓDŹ')).toBe('zolta lodz')
    expect(ids(searchGroups([{ options: [{ id: 'boat', label: 'Żółta łódź' }] }], 'LODZ'))).toEqual([['boat']])
  })
})

describe('recent commands', () => {
  it('come first, in their own order, and leave their groups', () => {
    const groups = recentFirst(GROUPS, { label: 'Recent', ids: ['clean', 'new'] })
    expect(ids(groups)).toEqual([['clean', 'new'], ['pdf', 'open'], ['assign']])
    expect(groups[0]?.label).toBe('Recent')
  })

  it('skip an id that no longer exists and a group they emptied', () => {
    expect(recentFirst(GROUPS, { label: 'Recent', ids: ['gone'] })).toBe(GROUPS)
    expect(ids(recentFirst(GROUPS, { label: 'Recent', ids: ['clean', 'assign'] }))).toEqual([['clean', 'assign'], ['new', 'pdf', 'open']])
  })

  it('change nothing when there are none', () => {
    expect(recentFirst(GROUPS, undefined)).toBe(GROUPS)
  })
})

describe('command pages', () => {
  it('follow the path of ids and stop at an option without a page', () => {
    expect(pagesAt(GROUPS, [])).toEqual([])
    expect(pagesAt(GROUPS, ['assign'])).toEqual([PEOPLE])
    expect(pagesAt(GROUPS, ['assign', 'ada'])).toEqual([PEOPLE])
    expect(pagesAt(GROUPS, ['pdf'])).toEqual([])
  })
})

describe('command rows', () => {
  it('count options and named groups, up to eight and a half', () => {
    expect(optionsIn(GROUPS)).toBe(5)
    expect(rowsShown(GROUPS, undefined)).toBe(7)
    expect(rowsShown([...GROUPS, ...GROUPS], undefined)).toBe(8.5)
  })

  it('keep the height that is asked for and room for options that are still loading', () => {
    expect(rowsShown(GROUPS, 4)).toBe(4.5)
    expect(rowsShown([], undefined)).toBe(8.5)
  })
})

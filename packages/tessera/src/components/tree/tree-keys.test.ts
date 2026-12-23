import { describe, expect, test } from 'vitest'
import { NOTHING_TYPED, type Typed } from '../../behavior/collection'
import { moveInTree, type TreeMove } from './tree-keys'
import { listRows, type TreeItem } from './tree-rows'

const FILES: readonly TreeItem[] = [
  { id: 'book', title: 'Book', items: [{ id: 'off', title: 'Off', disabled: true }, { id: 'one', title: 'One' }] },
  { id: 'notes', title: 'Notes', items: [{ id: 'north', title: 'North' }] },
  { id: 'gone', title: 'Gone', disabled: true, items: [{ id: 'inside', title: 'Inside' }] },
]
const ROWS = listRows(FILES, ['book', 'gone'])
const PLAIN = { ctrlKey: false, altKey: false, metaKey: false, isComposing: false }

const press = (id: string, key: string, more: { readonly mirrored?: boolean; readonly typed?: Typed; readonly ctrlKey?: boolean } = {}): TreeMove | undefined =>
  moveInTree({
    rows: ROWS,
    at: ROWS.findIndex(({ item }) => item.id === id),
    mirrored: more.mirrored ?? false,
    stroke: { ...PLAIN, key, ctrlKey: more.ctrlKey ?? false },
    typed: more.typed ?? NOTHING_TYPED,
    now: 100,
    typingPause: 500,
  })

describe('the keys of a tree', () => {
  test('open a closed branch, then go inside past what is off', () => {
    expect(press('notes', 'ArrowRight')).toMatchObject({ toggle: ['notes'] })
    expect(press('book', 'ArrowRight')).toMatchObject({ focus: 'one' })
    expect(press('one', 'ArrowRight')?.focus).toBeUndefined()
  })

  test('close an open branch, and go from a leaf to its branch', () => {
    expect(press('book', 'ArrowLeft')).toMatchObject({ toggle: ['book'] })
    expect(press('one', 'ArrowLeft')).toMatchObject({ focus: 'book' })
    expect(press('inside', 'ArrowLeft')?.focus).toBeUndefined()
  })

  test('turn round from right to left', () => {
    expect(press('notes', 'ArrowLeft', { mirrored: true })).toMatchObject({ toggle: ['notes'] })
    expect(press('one', 'ArrowRight', { mirrored: true })).toMatchObject({ focus: 'book' })
  })

  test('go from row to row and stop at both ends', () => {
    expect([press('book', 'ArrowDown')?.focus, press('notes', 'ArrowUp')?.focus, press('one', 'Home')?.focus, press('book', 'End')?.focus]).toEqual(['one', 'one', 'book', 'inside'])
    expect(press('book', 'ArrowUp')).toMatchObject({ focus: undefined })
  })

  test('choose with Space, and choose and open with Enter', () => {
    expect(press('one', ' ')).toMatchObject({ choose: 'one' })
    expect(press('notes', 'Enter')).toMatchObject({ choose: 'notes', toggle: ['notes'] })
    expect(press('one', 'Enter')).toMatchObject({ choose: 'one', toggle: undefined })
  })

  test('open every closed sibling with a star', () => {
    expect(press('book', '*')).toMatchObject({ toggle: ['notes'] })
  })

  test('go to a typed name, with a space inside a word', () => {
    const typed = press('book', 'n')
    expect(typed?.focus).toBe('notes')
    expect(press('book', ' ', { typed: typed?.typed ?? NOTHING_TYPED })?.choose).toBeUndefined()
  })

  test('leave other keys and shortcuts to the page', () => {
    expect([press('book', 'Tab'), press('book', 'Escape'), press('book', 'ArrowDown', { ctrlKey: true })]).toEqual([undefined, undefined, undefined])
  })
})

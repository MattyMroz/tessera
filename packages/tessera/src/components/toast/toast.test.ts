import { expect, test } from 'vitest'
import { placeToasts } from './place-toasts'

test('every older toast stands behind the newer ones and over their heights', () => {
  expect(placeToasts([{ height: 40 }, { height: 56 }, { height: 40 }])).toEqual([
    { index: 0, offset: 0 },
    { index: 1, offset: 40 },
    { index: 2, offset: 96 },
  ])
})

test('a toast that leaves gives its place to the next one and keeps it to its end', () => {
  expect(placeToasts([{ height: 40, transitionStatus: 'ending' }, { height: 56 }, { height: 40, transitionStatus: 'ending' }, { height: 40 }])).toEqual([
    { index: 0, offset: 0 },
    { index: 0, offset: 0 },
    { index: 1, offset: 56 },
    { index: 1, offset: 56 },
  ])
})

test('a toast that has no height yet moves nobody', () => {
  expect(placeToasts([{ transitionStatus: 'starting' }, { height: 40 }])).toEqual([
    { index: 0, offset: 0 },
    { index: 1, offset: 0 },
  ])
})

import { expect, test } from 'vitest'
import { fillParts } from './parts'

test.each([
  ['nothing fills nothing', 0, 0],
  ['the smallest beginning fills one part', 0.001, 0.1],
  ['41 % fills four parts', 0.41, 0.4],
  ['46 % fills five parts', 0.46, 0.5],
  ['almost everything leaves the last part empty', 0.999, 0.9],
  ['everything fills everything', 1, 1],
])('%s', (_, share, filled) => {
  expect(fillParts(share, 10)).toBeCloseTo(filled)
})

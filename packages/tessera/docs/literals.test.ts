import { expect, test } from 'vitest'
import { listValues, orderLiterals, quote } from './literals.ts'

test('every list of literals in a type is ordered, also inside other types', () => {
  const type = "number | 'fit' | 'pairs' | readonly (number | 'fill' | 'hug')[]"
  expect(orderLiterals(type, ["'pairs'", "'fit'", "'hug'", "'fill'"])).toBe("number | 'pairs' | 'fit' | readonly (number | 'hug' | 'fill')[]")
})

test('a literal that the source does not list goes last and keeps its place among such', () => {
  expect(orderLiterals('1 | 2 | 3 | 4', ['4', '3'])).toBe('4 | 3 | 1 | 2')
})

test('quotes, bars and digits inside names do not break a list', () => {
  const values = ["it's", 'a | b']
  const type = values.map(quote).join(' | ')
  expect(listValues(type)).toEqual(values)
  expect(orderLiterals(`${type} | Heading1 | 1 | 2`, ['2', '1'])).toBe(`${type} | Heading1 | 2 | 1`)
})

test('only a closed list has values', () => {
  expect(listValues("'one'")).toEqual(['one'])
  expect(listValues("'one' | string")).toBeUndefined()
})

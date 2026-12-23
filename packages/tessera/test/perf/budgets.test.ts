import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, test } from 'vitest'
import { BUDGETS, findBreaches, type Budget } from './budgets'
import { describeBreach, describeLoad } from './sentences'

const SPECIFICATION = readFileSync(resolve(import.meta.dirname, '../../../../docs/specification.md'), 'utf8')

function limitsOf(rule: string): readonly number[] {
  const [, text] = new RegExp(`\\n- \\*\\*${rule}\\.\\*\\*(.*)\\n`).exec(SPECIFICATION) ?? []
  return (text?.match(/\d+/g) ?? []).map(Number)
}

test.each(Object.entries<Budget>(BUDGETS).filter(([, { limit }]) => limit > 1))('the limit of %s stands in the specification', (_, { limit, rule }) => {
  expect(limitsOf(rule)).toContain(limit)
})

test('a number over its limit is a breach and a number at its limit is not', () => {
  const { limit } = BUDGETS.modeChange
  const [breach, ...others] = findBreaches('load', { modeChange: limit + 0.1, sizeChange: BUDGETS.sizeChange.limit, hoverCommits: 0 }, {})
  expect(breach).toEqual({ subject: 'load', name: 'modeChange', value: limit + 0.1, limit })
  expect(others).toEqual([])
})

test('a size that the element explains moves the limit to the size it names, and moves no other limit', () => {
  const listBroken = (ownCode: number) => findBreaches('slider', { ownCode, hoverCommits: 1 }, { ownCode: 5 }).map(({ name, limit }) => [name, limit])
  expect(listBroken(4.7)).toEqual([['hoverCommits', 0]])
  expect(listBroken(5.1)).toEqual([['hoverCommits', 0], ['ownCode', 5]])
})

test('times measured beside other heavy work are called too high', () => {
  expect(describeLoad(20)).toBe('the processor was 20 % busy')
  expect(describeLoad(70)).toContain('too high')
})

test('a breach names the rule, the thing and both numbers', () => {
  expect(describeBreach({ subject: 'slider', name: 'ownCode', value: 4.72, limit: 3 })).toBe('OVER Q5 slider: its own code after gzip 4.7 kB, limit 3.0 kB')
})

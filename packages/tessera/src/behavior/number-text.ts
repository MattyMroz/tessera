import type { Range } from './range'

type NumberText = { readonly value: number; readonly start: number; readonly end: number }

const NUMBER = /[-\u2212]?(?:\d[\d\s.,'\u2019]*)?[.,]?\d+/u
const GROUP_SIGNS = [',', '.', "'", '\u2019']

export function findNumber(text: string, groupSign: string | undefined): NumberText | undefined {
  const found = NUMBER.exec(text)
  if (!found) return undefined
  const [written] = found
  const digits = written.replaceAll(/\s/g, '').replace('\u2212', '-')
  const value = Number((groupSign === undefined ? digits : digits.replaceAll(groupSign, '')).replace(',', '.'))
  return Number.isFinite(value) ? { value, start: found.index, end: found.index + written.length } : undefined
}

export function findGroupSign(format: (value: number) => string, { min, max }: Range): string | undefined {
  const longest = Math.abs(min) > Math.abs(max) ? min : max
  const words = format(longest)
  return GROUP_SIGNS.find((sign) => words.includes(sign) && findNumber(words, sign)?.value === longest)
}

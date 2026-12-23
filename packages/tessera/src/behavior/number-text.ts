type NumberText = { readonly value: number; readonly start: number; readonly end: number }

const NUMBER = /[-\u2212]?(?:\d[\d\s,]*)?[.,]?\d+/u

export function findNumber(text: string, isGrouped: boolean): NumberText | undefined {
  const found = NUMBER.exec(text)
  if (!found) return undefined
  const [written] = found
  const digits = written.replaceAll(/\s/g, '').replace('\u2212', '-')
  const value = Number(isGrouped ? digits.replaceAll(',', '') : digits.replace(',', '.'))
  return Number.isFinite(value) ? { value, start: found.index, end: found.index + written.length } : undefined
}

export function groupsByComma(words: string, value: number): boolean {
  return words.includes(',') && findNumber(words, true)?.value === value
}

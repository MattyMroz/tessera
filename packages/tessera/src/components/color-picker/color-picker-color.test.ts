import { describe, expect, it } from 'vitest'
import { COLOR_FORMATS, pureHue, readColor, writeColor, type ColorFormat, type Shade } from './color-picker-color'

const BYTES = [0, 36, 73, 109, 146, 182, 219, 255]
const SAMPLES = BYTES.flatMap((red) => BYTES.flatMap((green) => BYTES.map((blue) => [red, green, blue] as const)))

function shade(text: string): Shade {
  const read = readColor(text)
  if (!read) throw new Error(`${text} is not a color`)
  return read.shade
}

function hex(text: string): string {
  return writeColor(shade(text), 'hex')
}

function hexOfBytes(bytes: readonly number[]): string {
  return `#${bytes.map((byte) => byte.toString(16).padStart(2, '0')).join('')}`
}

describe('reading', () => {
  it.each([
    ['#3b82f6', '#3b82f6'],
    ['  #3B82F6 ', '#3b82f6'],
    ['3b82f6', '#3b82f6'],
    ['#fff', '#ffffff'],
    ['#f008', '#ff000088'],
    ['#3b82f6cc', '#3b82f6cc'],
    ['#3b82f6ff', '#3b82f6'],
    ['rgb(59 130 246)', '#3b82f6'],
    ['rgb(59, 130, 246)', '#3b82f6'],
    ['rgba(59, 130, 246, 0.8)', '#3b82f6cc'],
    ['rgb(59 130 246 / 80%)', '#3b82f6cc'],
    ['RGB(100% 0% 50%)', '#ff0080'],
    ['rgb(300 -20 0)', '#ff0000'],
    ['hsl(217.2 91.2% 59.8%)', '#3b82f6'],
    ['hsl(217.2, 91.2%, 59.8%)', '#3b82f6'],
    ['hsla(0.5turn, 100%, 50%, .5)', '#00ffff80'],
    ['hsl(-120deg 100% 50%)', '#0000ff'],
    ['oklch(62.3% 0.188 259.8)', '#3b82f6'],
    ['oklch(0.623 0.188 259.8deg / 0.8)', '#3b82f6cc'],
    ['oklch(100% none none)', '#ffffff'],
  ])('reads %s as %s', (text, expected) => {
    expect(hex(text)).toBe(expected)
  })

  it.each(['', '#', '#12', '#12345', '#ggg', 'blue', 'rgb(1 2)', 'rgb(1 2 3 4 5)', 'rgb(1deg 2 3)', 'hsl(10px 1% 1%)', 'oklch(a b c)', 'lab(1 2 3)', 'rgb(1 2 3'])(
    'does not read %j',
    (text) => {
      expect(readColor(text)).toBeNull()
    },
  )

  it.each([
    ['#fff', 'hex'],
    ['rgba(0, 0, 0, 1)', 'rgb'],
    ['hsl(1 2% 3%)', 'hsl'],
    ['oklch(0.5 0.1 20)', 'oklch'],
  ])('tells that %s is written in %s', (text, format) => {
    expect(readColor(text)?.format).toBe(format)
  })

  it('brings a color outside of sRGB back into it at the same lightness and hue', () => {
    const [, lightness = '', chroma = '', hue = ''] = /oklch\(([\d.]+)% ([\d.]+) ([\d.]+)\)/.exec(writeColor(shade('oklch(70% 0.37 150)'), 'oklch')) ?? []
    expect(Number(lightness)).toBeCloseTo(70, 0)
    expect(Number(hue)).toBeCloseTo(150, 0)
    expect(Number(chroma)).toBeLessThan(0.37)
    expect(Number(chroma)).toBeGreaterThan(0.18)
  })
})

describe('writing', () => {
  it.each<[ColorFormat, string]>([
    ['hex', '#3b82f6'],
    ['rgb', 'rgb(59 130 246)'],
    ['hsl', 'hsl(217.2 91.2% 59.8%)'],
    ['oklch', 'oklch(62.31% 0.188 259.81)'],
  ])('writes blue in %s as %s', (format, expected) => {
    expect(writeColor(shade('#3b82f6'), format)).toBe(expected)
  })

  it.each<[ColorFormat, string]>([
    ['hex', '#3b82f680'],
    ['rgb', 'rgb(59 130 246 / 0.5)'],
    ['hsl', 'hsl(217.2 91.2% 59.8% / 0.5)'],
    ['oklch', 'oklch(62.31% 0.188 259.81 / 0.5)'],
  ])('writes a half transparent blue in %s as %s', (format, expected) => {
    expect(writeColor(shade('#3b82f680'), format)).toBe(expected)
  })

  it('writes gray without a hue', () => {
    expect(writeColor(shade('#808080'), 'oklch')).toBe('oklch(59.99% 0 0)')
    expect(writeColor(shade('#808080'), 'hsl')).toBe('hsl(0 0% 50.2%)')
  })

  it('writes a hue as a pure color', () => {
    expect(pureHue(217.24)).toBe('hsl(217.2 100% 50%)')
  })
})

describe('both ways', () => {
  it.each(COLOR_FORMATS)('keeps every sample equal within one step of a channel through %s', (format) => {
    const far = SAMPLES.filter((bytes) => {
      const back = hex(writeColor(shade(hexOfBytes(bytes)), format))
      return bytes.some((byte, index) => Math.abs(byte - Number.parseInt(back.slice(index * 2 + 1, index * 2 + 3), 16)) > (format === 'oklch' ? 1 : 0))
    })
    expect(far).toEqual([])
  })

  it('keeps every whole percent of opacity through hex', () => {
    const percents = Array.from({ length: 101 }, (_, index) => index)
    const kept = percents.map((percent) => Math.round(shade(writeColor({ ...shade('#000'), alpha: percent / 100 }, 'hex')).alpha * 100))
    expect(kept).toEqual(percents)
  })
})

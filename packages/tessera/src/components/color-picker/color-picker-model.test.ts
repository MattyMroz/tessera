import { describe, expect, it, vi } from 'vitest'
import {
  createPickedStore,
  indexColors,
  isClear,
  pick,
  pickOrKeep,
  repaint,
  shadeAt,
  spokenLevel,
  spotAfter,
  spotOf,
  swatchLike,
  type ColorRules,
  type Picked,
} from './color-picker-model'

const EVERY: ColorRules = { formats: ['hex', 'rgb', 'hsl', 'oklch'], alpha: true }
const HEX_ONLY: ColorRules = { formats: ['hex'], alpha: false }
const NAMES = { saturation: 'Saturation', brightness: 'Brightness' }

function picked(text: string, rules: ColorRules = EVERY): Picked {
  const found = pick(text, rules)
  if (!found) throw new Error(`${text} is not a color`)
  return found
}

describe('pick', () => {
  it('keeps the notation of the text when it is offered', () => {
    expect(picked('rgba(59, 130, 246, 0.8)')).toMatchObject({ text: 'rgb(59 130 246 / 0.8)', format: 'rgb' })
  })

  it('writes the first offered notation for a text in another one', () => {
    expect(picked('rgb(59 130 246 / 0.8)', HEX_ONLY)).toMatchObject({ text: '#3b82f6', format: 'hex' })
  })

  it('refuses a text that is not a color and keeps it only when asked to', () => {
    expect(pick('blue', EVERY)).toBeNull()
    expect(pickOrKeep('blue', EVERY).text).toBe('blue')
  })

  it('treats an empty text as no color', () => {
    const none = picked(' ')
    expect(none.text).toBe('')
    expect(isClear(none)).toBe(true)
  })

  it('keeps the hue under gray and the saturation under black', () => {
    const { shade } = picked('#3b82f6')
    const gray = pick('#808080', EVERY, shade)
    const black = pick('#000000', EVERY, shade)
    expect(gray?.shade.hue).toBe(shade.hue)
    expect(gray?.shade.saturation).toBe(0)
    expect(black?.shade).toEqual({ ...shade, brightness: 0 })
  })
})

describe('swatches', () => {
  it('finds the swatch of the same color in any notation', () => {
    expect(swatchLike(picked('rgb(255 0 0)'), indexColors(['#00ff00', 'hsl(0 100% 50%)']))).toBe('hsl(0 100% 50%)')
    expect(swatchLike(picked('#ff0000'), indexColors(['#fe0000', 'red']))).toBe('')
    expect(swatchLike(picked(''), indexColors(['#ffffff']))).toBe('')
  })
})

describe('store', () => {
  it('tells its listeners about a new color only', () => {
    const store = createPickedStore(picked('#3b82f6'))
    const heard = vi.fn()
    const leave = store.subscribe(heard)
    store.set(store.get())
    expect(heard).not.toHaveBeenCalled()
    store.set(repaint({ ...store.get().shade, brightness: 0.5 }, 'hex'))
    expect(heard).toHaveBeenCalledTimes(1)
    leave()
    store.set(picked('#ffffff'))
    expect(heard).toHaveBeenCalledTimes(1)
  })
})

describe('pads', () => {
  const { shade } = picked('hsl(200 50% 50% / 0.5)')

  it.each(['area', 'hue', 'alpha'] as const)('puts the thumb of %s back where its color came from', (kind) => {
    const spot = { x: 0.25, y: kind === 'area' ? 0.75 : 0 }
    expect(spotOf(kind, shadeAt(kind, spot, shade))).toEqual(spot)
  })

  it('changes only its own part of the color', () => {
    expect(shadeAt('area', { x: 1, y: 0 }, shade)).toEqual({ ...shade, saturation: 1, brightness: 1 })
    expect(shadeAt('hue', { x: 0.5, y: 0 }, shade)).toEqual({ ...shade, hue: 180 })
    expect(shadeAt('alpha', { x: 0.123, y: 0 }, shade)).toEqual({ ...shade, alpha: 0.12 })
  })

  it.each([
    ['ArrowRight', false, { x: 0.51, y: 0.5 }],
    ['ArrowLeft', true, { x: 0.4, y: 0.5 }],
    ['ArrowUp', false, { x: 0.5, y: 0.49 }],
    ['ArrowDown', true, { x: 0.5, y: 0.6 }],
    ['PageUp', false, { x: 0.5, y: 0.4 }],
    ['Home', false, { x: 0, y: 0.5 }],
    ['End', false, { x: 1, y: 0.5 }],
  ])('moves the thumb of the area after %s with shift %s', (key, shiftKey, expected) => {
    const next = spotAfter('area', { x: 0.5, y: 0.5 }, { key, shiftKey }, false)
    expect(next?.x).toBeCloseTo(expected.x)
    expect(next?.y).toBeCloseTo(expected.y)
  })

  it('mirrors the sideways arrows from right to left and ignores other keys', () => {
    expect(spotAfter('hue', { x: 0.5, y: 0 }, { key: 'ArrowLeft', shiftKey: false }, true)?.x).toBeCloseTo(181 / 360)
    expect(spotAfter('hue', { x: 0.5, y: 0 }, { key: 'a', shiftKey: false }, false)).toBeNull()
  })

  it('says both values of the area and one of a track', () => {
    expect(spokenLevel('area', { ...shade, saturation: 0.76, brightness: 0.96 }, NAMES)).toBe('Saturation 76%, Brightness 96%')
    expect(spokenLevel('hue', shade, NAMES)).toBe('200°')
    expect(spokenLevel('alpha', shade, NAMES)).toBe('50%')
  })
})

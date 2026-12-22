import { afterAll, describe, expect, it, vi } from 'vitest'
import { MOTION } from '../../test/fixtures/motion'
import { milliseconds, parseMotion, readMotion } from './motion'

describe('motion outputs', () => {
  it.each([
    ['100ms', 100],
    ['.1s', 100],
    ['0.2s', 200],
    [' 150ms ', 150],
    ['0ms', 0],
    ['0s', 0],
    ['', 0],
  ])('reads the duration %j as %d ms', (value, expected) => {
    expect(milliseconds(value)).toBe(expected)
  })

  it('parses the engine outputs in the form the minified build serves them', () => {
    const outputs: Record<string, string> = {
      '--ts-motion-press-hold': '.05s',
      '--ts-motion-duration-follow': '.1s',
      '--ts-motion-duration-hover-out': '.15s',
      '--ts-motion-duration-choice': '220ms',
      '--ts-motion-ease-hover': ' ease-out',
      '--ts-motion-duration-lead': '.2s',
      '--ts-motion-duration-trail': '.42s',
      '--ts-motion-duration-climb': '.32s',
      '--ts-motion-duration-fill': '.26s',
      '--ts-motion-duration-follow-lead': '.12s',
      '--ts-motion-duration-follow-trail': '.26s',
      '--ts-motion-duration-follow-climb': '.28s',
      '--ts-motion-slide-damping': '1',
    }
    expect(parseMotion((name) => outputs[name] ?? '')).toEqual(MOTION)
  })

  it('treats missing outputs as no motion', () => {
    const still = { lead: 0, trail: 0, climb: 0, damping: 1 }
    expect(parseMotion(() => '')).toEqual({ pressHold: 0, follow: 0, hoverOut: 0, choice: 0, ease: '', fill: 0, slide: still, followSlide: still })
  })

  describe('readMotion', () => {
    const page = {} as Element
    const still = {} as Element
    const outputs = new Map<string, string>([['--ts-motion-duration-follow', '.1s'], ['--ts-motion-press-hold', '.05s']])
    const style = { getPropertyValue: (name: string) => outputs.get(name) ?? '' }
    const stillStyle = { getPropertyValue: () => '0s' }
    let reads = 0
    vi.stubGlobal('getComputedStyle', (element: Element) => {
      reads++
      return element === still ? stillStyle : style
    })

    afterAll(() => {
      vi.unstubAllGlobals()
    })

    it('reads the style of the element once at every call, so a changed subtree changes the next motion', () => {
      reads = 0
      expect(readMotion(page)).toMatchObject({ follow: 100, pressHold: 50 })
      expect(reads).toBe(1)
      outputs.set('--ts-motion-duration-follow', '0s')
      outputs.set('--ts-motion-press-hold', '0s')
      expect(readMotion(page)).toMatchObject({ follow: 0, pressHold: 0 })
      expect(reads).toBe(2)
    })

    it('reads every element from its own style', () => {
      outputs.set('--ts-motion-duration-follow', '.1s')
      expect(readMotion(page).follow).toBe(100)
      expect(readMotion(still).follow).toBe(0)
    })
  })
})

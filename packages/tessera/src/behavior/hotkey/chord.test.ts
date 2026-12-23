import { describe, expect, it } from 'vitest'
import { findTaken, isSameChord, parseHotkey, readHotkey, SYSTEMS, writeHotkey } from './chord'

describe('readHotkey', () => {
  it('reads modifiers and one key', () => {
    expect(readHotkey('Mod+Shift+K')).toEqual({ held: ['Mod', 'Shift'], key: 'K' })
    expect(readHotkey('F5')).toEqual({ held: [], key: 'F5' })
    expect(readHotkey('/')).toEqual({ held: [], key: '/' })
  })

  it('reads any order and any case and writes one', () => {
    for (const text of ['shift+mod+k', 'SHIFT+MOD+K', 'Mod+Shift+K']) expect(writeHotkey(parseHotkey(text))).toBe('Mod+Shift+K')
    expect(writeHotkey(parseHotkey('ctrl+arrowup'))).toBe('Ctrl+ArrowUp')
    expect(writeHotkey(parseHotkey('alt+numpadadd'))).toBe('Alt+NumpadAdd')
    expect(writeHotkey(parseHotkey('mod+ö'))).toBe('Mod+Ö')
  })

  it('knows no unknown modifier, no unknown key and no empty place', () => {
    for (const text of ['', '+', 'Mod', 'Mod+', '+K', 'Command+K', 'Mod+Hyper+K', 'Mod+Esc', 'Mod+K+L', 'Mod++', 'F25', 'Numpad10']) {
      expect(readHotkey(text), text).toBeUndefined()
    }
  })
})

describe('parseHotkey', () => {
  it('says what is wrong and how to write it', () => {
    expect(() => parseHotkey('Mod+Hyper+K')).toThrow(/"Mod\+Hyper\+K" is not a shortcut.*Mod, Ctrl, Alt, Shift, Meta/)
  })
})

describe('isSameChord', () => {
  it('knows Mod and the main modifier of the system as one key', () => {
    const [portable, written] = [parseHotkey('Mod+K'), parseHotkey('Ctrl+K')]
    expect(SYSTEMS.map((system) => isSameChord(portable, written, system))).toEqual([false, true, true])
    expect(isSameChord(portable, parseHotkey('Meta+K'), 'mac')).toBe(true)
  })
})

describe('findTaken', () => {
  const uses = [
    { hotkey: 'Mod+K', name: 'Search' },
    { hotkey: 'Alt+F4', name: 'Close the window' },
  ]

  it('tells who uses a shortcut already, also when it is written in another way', () => {
    expect(findTaken('ctrl+k', uses, 'windows')?.name).toBe('Search')
    expect(findTaken('Meta+K', uses, 'mac')?.name).toBe('Search')
    expect(findTaken('alt+f4', uses, 'linux')?.name).toBe('Close the window')
  })

  it('finds nobody for a free one', () => {
    expect(findTaken('Ctrl+K', uses, 'mac')).toBeUndefined()
    expect(findTaken('Mod+Shift+K', uses, 'windows')).toBeUndefined()
  })
})

import { describe, expect, it } from 'vitest'
import { listCaps, sayHotkey, writeAriaHotkey } from './caps'
import { SYSTEMS } from './chord'

describe('listCaps', () => {
  it('writes what is printed on the keys', () => {
    expect(listCaps('Ctrl+Shift+K', 'windows')).toEqual(['Ctrl', 'Shift', 'K'])
    expect(listCaps('Alt+PageUp', 'windows')).toEqual(['Alt', 'PgUp'])
    expect(listCaps('Mod+Plus', 'linux')).toEqual(['Ctrl', '+'])
    expect(listCaps('Numpad8', 'windows')).toEqual(['Num 8'])
    expect(listCaps('NumpadAdd', 'windows')).toEqual(['Num +'])
    expect(listCaps('F12', 'windows')).toEqual(['F12'])
  })

  it('names the same shortcut in the way of each system', () => {
    expect(listCaps('Mod+Shift+K', 'mac')).toEqual(['⇧', '⌘', 'K'])
    expect(listCaps('Mod+Shift+K', 'windows')).toEqual(['Ctrl', 'Shift', 'K'])
    expect(SYSTEMS.map((system) => listCaps('Meta+E', system)[0])).toEqual(['⌘', 'Win', 'Super'])
  })

  it('takes the names of another keyboard from the app', () => {
    expect(listCaps('Mod+Space', 'windows', { Ctrl: 'Strg', Space: 'Leertaste' })).toEqual(['Strg', 'Leertaste'])
  })
})

describe('sayHotkey', () => {
  it('says the keys in words', () => {
    expect(sayHotkey('Mod+Shift+K', 'windows')).toBe('Control Shift K')
    expect(sayHotkey('Mod+Alt+K', 'mac')).toBe('Option Command K')
    expect(sayHotkey('Alt+ArrowUp', 'windows')).toBe('Alt Arrow Up')
    expect(sayHotkey('Meta+Numpad8', 'windows')).toBe('Windows Numpad 8')
    expect(sayHotkey('F12', 'windows')).toBe('F12')
    expect(sayHotkey('Mod+Space', 'windows', { Ctrl: 'Strg', Space: 'Leertaste' })).toBe('Strg Leertaste')
  })
})

describe('writeAriaHotkey', () => {
  it('names the keys for a screen reader the standard way', () => {
    expect(writeAriaHotkey('Mod+K', 'windows')).toBe('Control+K')
    expect(writeAriaHotkey('Mod+K', 'mac')).toBe('Meta+K')
    expect(writeAriaHotkey('Alt+ArrowUp', 'windows')).toBe('Alt+ArrowUp')
    expect(writeAriaHotkey('Mod+NumpadAdd', 'windows')).toBe('Control+Plus')
    expect(writeAriaHotkey('Numpad8', 'windows')).toBe('8')
    expect(writeAriaHotkey('/', 'windows')).toBe('/')
  })
})

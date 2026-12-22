import { describe, expect, it } from 'vitest'
import { isHotkey, type HotkeyPress } from './command-hotkey'

const press = (key: string, extra: Partial<HotkeyPress> = {}): HotkeyPress => ({
  key,
  code: `Key${key.toUpperCase()}`,
  altKey: false,
  ctrlKey: false,
  metaKey: false,
  shiftKey: false,
  repeat: false,
  isComposing: false,
  ...extra,
})

describe('command hotkey', () => {
  it('takes Mod for Control, and for Command on Apple', () => {
    expect(isHotkey(press('k', { ctrlKey: true }), 'Mod+K', false)).toBe(true)
    expect(isHotkey(press('k', { metaKey: true }), 'Mod+K', false)).toBe(false)
    expect(isHotkey(press('k', { metaKey: true }), 'Mod+K', true)).toBe(true)
    expect(isHotkey(press('k', { ctrlKey: true }), 'Mod+K', true)).toBe(false)
  })

  it('wants exactly the named modifiers', () => {
    expect(isHotkey(press('k'), 'Mod+K', false)).toBe(false)
    expect(isHotkey(press('k', { ctrlKey: true, shiftKey: true }), 'Mod+K', false)).toBe(false)
    expect(isHotkey(press('P', { ctrlKey: true, shiftKey: true }), 'Mod+Shift+P', false)).toBe(true)
  })

  it('knows the key by its place on a keyboard with other letters', () => {
    expect(isHotkey(press('л', { code: 'KeyK', ctrlKey: true }), 'Mod+K', false)).toBe(true)
  })

  it('takes a key without modifiers', () => {
    expect(isHotkey(press('/', { code: 'Slash' }), '/', false)).toBe(true)
    expect(isHotkey(press('/', { code: 'Slash', ctrlKey: true }), '/', false)).toBe(false)
  })

  it('ignores a held key and a key of an input method', () => {
    expect(isHotkey(press('k', { ctrlKey: true, repeat: true }), 'Mod+K', false)).toBe(false)
    expect(isHotkey(press('k', { ctrlKey: true, isComposing: true }), 'Mod+K', false)).toBe(false)
  })
})

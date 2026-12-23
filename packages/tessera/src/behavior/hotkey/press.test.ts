import { describe, expect, it } from 'vitest'
import { belongsToField, isPressed, listHeld, recordHotkey, type KeyPress } from './press'

function press(key: string, code: string, held = ''): KeyPress {
  const getModifierState = (name: string): boolean => name === 'AltGraph' && held.includes('g')
  return { key, code, ctrlKey: held.includes('c'), altKey: held.includes('a'), shiftKey: held.includes('s'), metaKey: held.includes('m'), getModifierState }
}

describe('recordHotkey on every keyboard', () => {
  it.each([
    ['a letter with the main modifier', press('k', 'KeyK', 'c'), 'Mod+K'],
    ['a letter with Shift, which is a capital', press('K', 'KeyK', 'cs'), 'Mod+Shift+K'],
    ['modifiers in one order', press('K', 'KeyK', 'msac'), 'Mod+Alt+Shift+Meta+K'],
    ['a Polish letter by its place', press('ą', 'KeyA', 'ca'), 'Mod+Alt+A'],
    ['a Cyrillic letter by its place', press('ф', 'KeyA', 'c'), 'Mod+A'],
    ['a letter of a German layout by its cap', press('z', 'KeyY', 'c'), 'Mod+Z'],
    ['a letter of a French layout by its cap', press('a', 'KeyQ', 'c'), 'Mod+A'],
    ['a German letter that stands in the place of a sign', press('ö', 'Semicolon', 'c'), 'Mod+Ö'],
    ['the same letter with Shift', press('Ö', 'Semicolon', 'cs'), 'Mod+Shift+Ö'],
    ['a letter without a capital', press('ß', 'Minus', 'c'), 'Mod+ß'],
    ['a digit under Shift', press('!', 'Digit1', 'cs'), 'Mod+Shift+1'],
    ['a digit of a French layout', press('&', 'Digit1', 'c'), 'Mod+1'],
    ['a sign', press('/', 'Slash'), '/'],
    ['a sign under Shift by its place', press('?', 'Slash', 'cs'), 'Mod+Shift+/'],
    ['a dead key by its place', press('Dead', 'Backquote', 's'), 'Shift+`'],
    ['the plus of a German layout', press('+', 'BracketRight', 'c'), 'Mod+Plus'],
    ['the plus of an American layout, which needs Shift', press('+', 'Equal', 'cs'), 'Mod+Shift+='],
    ['the space bar', press(' ', 'Space', 'c'), 'Mod+Space'],
    ['a function key alone', press('F5', 'F5'), 'F5'],
    ['an arrow', press('ArrowUp', 'ArrowUp', 'a'), 'Alt+ArrowUp'],
    ['a digit of the number pad apart from the digit of the row', press('8', 'Numpad8', 'c'), 'Mod+Numpad8'],
    ['an arrow of the number pad without Num Lock as an arrow', press('ArrowUp', 'Numpad8', 'a'), 'Alt+ArrowUp'],
    ['the Enter of the number pad as Enter', press('Enter', 'NumpadEnter', 'c'), 'Mod+Enter'],
    ['a named key on the place of a sign', press('Enter', 'Quote', 'c'), 'Mod+Enter'],
    ['a letter of a screen keyboard without a place', press('k', '', 'c'), 'Mod+K'],
  ])('reads %s', (_, event, expected) => {
    expect(recordHotkey(event, 'windows')).toBe(expected)
  })
})

describe('recordHotkey', () => {
  it('writes the main modifier of each system as Mod', () => {
    expect(recordHotkey(press('s', 'KeyS', 'm'), 'mac')).toBe('Mod+S')
    expect(recordHotkey(press('s', 'KeyS', 'c'), 'mac')).toBe('Ctrl+S')
    expect(recordHotkey(press('s', 'KeyS', 'm'), 'linux')).toBe('Meta+S')
    expect(recordHotkey(press('å', 'KeyA', 'am'), 'mac')).toBe('Mod+Alt+A')
    expect(recordHotkey(press('æ', 'Quote', 'a'), 'mac')).toBe("Alt+'")
  })

  it('takes no letter that Alt Gr writes, but takes Option on a Mac', () => {
    expect(recordHotkey(press('ą', 'KeyA', 'g'), 'windows')).toBeUndefined()
    expect(recordHotkey(press('€', 'KeyE', 'cag'), 'linux')).toBeUndefined()
    expect(recordHotkey(press('k', 'KeyK', 'cag'), 'windows')).toBe('Mod+Alt+K')
    expect(recordHotkey(press('˚', 'KeyK', 'ag'), 'mac')).toBe('Alt+K')
  })

  it('waits while only modifiers are held and knows which', () => {
    expect(recordHotkey(press('Control', 'ControlLeft', 'c'), 'windows')).toBeUndefined()
    expect(recordHotkey(press('AltGraph', 'AltRight', 'ca'), 'windows')).toBeUndefined()
    expect(listHeld(press('Shift', 'ShiftLeft', 'cs'))).toEqual(['Ctrl', 'Shift'])
  })

  it('takes nothing from an unknown key or from text under composition', () => {
    expect(recordHotkey(press('Unidentified', ''), 'windows')).toBeUndefined()
    expect(recordHotkey(press('Process', 'KeyA'), 'windows')).toBeUndefined()
    expect(recordHotkey(press('AudioVolumeUp', 'AudioVolumeUp'), 'windows')).toBeUndefined()
    expect(recordHotkey(press('Dead', ''), 'windows')).toBeUndefined()
  })
})

describe('isPressed', () => {
  it('hears exactly what was recorded', () => {
    const save = press('S', 'KeyS', 'cs')
    expect(isPressed(save, recordHotkey(save, 'windows') ?? '', 'windows')).toBe(true)
    expect(isPressed(press('s', 'KeyS', 'c'), 'Mod+Shift+S', 'windows')).toBe(false)
    expect(isPressed(press('S', 'KeyS', 'csa'), 'Mod+Shift+S', 'windows')).toBe(false)
  })

  it('takes Mod for Command on a Mac and for Control elsewhere', () => {
    expect(isPressed(press('k', 'KeyK', 'c'), 'Mod+K', 'windows')).toBe(true)
    expect(isPressed(press('k', 'KeyK', 'c'), 'Mod+K', 'linux')).toBe(true)
    expect(isPressed(press('k', 'KeyK', 'm'), 'Mod+K', 'mac')).toBe(true)
    expect(isPressed(press('k', 'KeyK', 'c'), 'Mod+K', 'mac')).toBe(false)
  })

  it('hears nothing in a modifier alone', () => {
    expect(isPressed(press('Control', 'ControlLeft', 'c'), 'Mod+K', 'windows')).toBe(false)
  })
})

describe('belongsToField', () => {
  it('leaves plain keys to the text and lets the rest work while typing', () => {
    expect(belongsToField(press('/', 'Slash'))).toBe(true)
    expect(belongsToField(press('B', 'KeyB', 's'))).toBe(true)
    expect(belongsToField(press('F', 'KeyF', 's'))).toBe(true)
    expect(belongsToField(press('k', 'KeyK', 'c'))).toBe(false)
    expect(belongsToField(press('F2', 'F2'))).toBe(false)
  })
})

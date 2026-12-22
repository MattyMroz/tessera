import { describe, expect, it } from 'vitest'
import { capsOf, heldBy, isShortcut, portableShortcut, settleShortcut, shortcutOf, spokenKeys, standardNames, worksWhileTyping, type KeyPress } from './shortcut-field-keys'

function press(key: string, code: string, held = ''): KeyPress {
  return { key, code, ctrlKey: held.includes('c'), altKey: held.includes('a'), shiftKey: held.includes('s'), metaKey: held.includes('m') }
}

describe('recording', () => {
  it.each([
    ['a letter with a modifier', press('k', 'KeyK', 'c'), 'ctrl+k'],
    ['a letter with Shift, which is a capital', press('K', 'KeyK', 'cs'), 'ctrl+shift+k'],
    ['modifiers in one order', press('K', 'KeyK', 'msac'), 'ctrl+alt+shift+meta+k'],
    ['a Polish letter by its place', press('ą', 'KeyA', 'ca'), 'ctrl+alt+a'],
    ['a Cyrillic letter by its place', press('ф', 'KeyA', 'c'), 'ctrl+a'],
    ['a letter of a German layout by its cap', press('z', 'KeyY', 'c'), 'ctrl+z'],
    ['a letter of a French layout by its cap', press('a', 'KeyQ', 'c'), 'ctrl+a'],
    ['a digit under Shift', press('!', 'Digit1', 'cs'), 'ctrl+shift+1'],
    ['a digit of a French layout', press('&', 'Digit1', 'c'), 'ctrl+1'],
    ['a sign', press('/', 'Slash'), '/'],
    ['a sign under Shift by its place', press('?', 'Slash', 'cs'), 'ctrl+shift+/'],
    ['a dead key by its place', press('Dead', 'Backquote', 's'), 'shift+`'],
    ['the plus of a German layout', press('+', 'BracketRight', 'c'), 'ctrl+plus'],
    ['the plus of an American layout, which needs Shift', press('+', 'Equal', 'cs'), 'ctrl+shift+='],
    ['the space bar', press(' ', 'Space', 'c'), 'ctrl+space'],
    ['a function key alone', press('F5', 'F5'), 'f5'],
    ['an arrow', press('ArrowUp', 'ArrowUp', 'a'), 'alt+arrowup'],
    ['a key of the number pad apart from the digit', press('8', 'Numpad8', 'c'), 'ctrl+numpad8'],
    ['a letter of a screen keyboard without a place', press('k', '', 'c'), 'ctrl+k'],
  ])('reads %s', (_, event, expected) => {
    expect(shortcutOf(event)).toBe(expected)
  })

  it('keeps one value for the main modifier of every computer', () => {
    expect(portableShortcut('ctrl+shift+s', false)).toBe('mod+shift+s')
    expect(portableShortcut('shift+meta+s', true)).toBe('mod+shift+s')
    expect(portableShortcut('ctrl+s', true)).toBe('ctrl+s')
    expect(portableShortcut('alt+f4', false)).toBe('alt+f4')
    expect(settleShortcut(portableShortcut('ctrl+alt+shift+meta+k', true), true)).toBe('ctrl+alt+shift+meta+k')
  })

  it('waits while only modifiers are held and knows which', () => {
    expect(shortcutOf(press('Control', 'ControlLeft', 'c'))).toBeNull()
    expect(shortcutOf(press('AltGraph', 'AltRight', 'ca'))).toBeNull()
    expect(heldBy(press('Shift', 'ShiftLeft', 'cs'))).toEqual(['ctrl', 'shift'])
  })

  it('takes nothing from an unknown key or from text under composition', () => {
    expect(shortcutOf(press('Unidentified', ''))).toBeNull()
    expect(shortcutOf(press('Process', 'KeyA'))).toBeNull()
  })
})

describe('listening', () => {
  it('hears exactly what was recorded', () => {
    const save = press('S', 'KeyS', 'cs')
    expect(isShortcut(save, shortcutOf(save) ?? '', false)).toBe(true)
    expect(isShortcut(press('s', 'KeyS', 'c'), 'ctrl+shift+s', false)).toBe(false)
  })

  it('reads the notation in any order and case', () => {
    expect(settleShortcut('Shift+Ctrl+K', false)).toBe('ctrl+shift+k')
  })

  it('takes mod for Command on a Mac and for Control elsewhere', () => {
    expect(isShortcut(press('k', 'KeyK', 'c'), 'mod+k', false)).toBe(true)
    expect(isShortcut(press('k', 'KeyK', 'm'), 'mod+k', true)).toBe(true)
    expect(isShortcut(press('k', 'KeyK', 'c'), 'mod+k', true)).toBe(false)
  })

  it('never hears a shortcut with an unknown modifier or without a key', () => {
    expect(isShortcut(press('k', 'KeyK'), 'command+k', false)).toBe(false)
    expect(isShortcut(press('Control', 'ControlLeft', 'c'), '', false)).toBe(false)
  })

  it('leaves plain keys to the text and lets the rest work while typing', () => {
    expect(worksWhileTyping(press('/', 'Slash'))).toBe(false)
    expect(worksWhileTyping(press('B', 'KeyB', 's'))).toBe(false)
    expect(worksWhileTyping(press('k', 'KeyK', 'c'))).toBe(true)
    expect(worksWhileTyping(press('F2', 'F2'))).toBe(true)
  })
})

describe('caps', () => {
  it('writes what is printed on the keys', () => {
    expect(capsOf('ctrl+shift+k', false)).toEqual(['Ctrl', 'Shift', 'K'])
    expect(capsOf('alt+pageup', false)).toEqual(['Alt', 'PgUp'])
    expect(capsOf('ctrl+plus', false)).toEqual(['Ctrl', '+'])
    expect(capsOf('numpad8', false)).toEqual(['Num 8'])
    expect(capsOf('f12', false)).toEqual(['F12'])
    expect(capsOf('', false)).toEqual([])
  })

  it('writes the signs of a Mac there', () => {
    expect(capsOf('mod+shift+k', true)).toEqual(['⇧', '⌘', 'K'])
    expect(capsOf('mod+shift+k', false)).toEqual(['Ctrl', 'Shift', 'K'])
  })

  it('takes the names of another keyboard from the app', () => {
    expect(capsOf('ctrl+space', false, { ctrl: 'Strg', space: 'Leertaste' })).toEqual(['Strg', 'Leertaste'])
  })

  it('names the keys for a screen reader the standard way', () => {
    expect(standardNames('mod+k', false)).toBe('Control+K')
    expect(standardNames('alt+arrowup', false)).toBe('Alt+ArrowUp')
    expect(standardNames('/', false)).toBe('/')
  })

  it('says the keys in words', () => {
    expect(spokenKeys('ctrl+shift+k', false)).toBe('Control Shift K')
    expect(spokenKeys('mod+alt+k', true)).toBe('Option Command K')
    expect(spokenKeys('ctrl+space', false, { ctrl: 'Strg', space: 'Leertaste' })).toBe('Strg Leertaste')
    expect(spokenKeys('', false)).toBe('')
  })
})

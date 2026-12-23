import { JOINT, parseHotkey, settleChord, type System } from './chord'

export type KeyNames = Readonly<Partial<Record<string, string>>>

type Names = Readonly<Record<string, string>>

const NUMPAD = 'Numpad'
const NUMPAD_CAP = 'Num '
const WORD_START = /(?<=[a-z])(?=[A-Z\d])/g
const NUMPAD_SIGNS: Names = { NumpadAdd: '+', NumpadSubtract: '-', NumpadMultiply: '*', NumpadDivide: '/', NumpadDecimal: '.' }
const CAPS: Names = {
  Plus: '+',
  Escape: 'Esc',
  Delete: 'Del',
  Insert: 'Ins',
  PageUp: 'PgUp',
  PageDown: 'PgDn',
  ArrowUp: '↑',
  ArrowDown: '↓',
  ArrowLeft: '←',
  ArrowRight: '→',
}
const MAC_CAPS: Names = { Ctrl: '⌃', Alt: '⌥', Shift: '⇧', Meta: '⌘', Enter: '↩', Backspace: '⌫', Delete: '⌦', Tab: '⇥', Escape: '⎋' }
const SYSTEM_CAPS: Readonly<Record<System, Names>> = { mac: MAC_CAPS, windows: { Meta: 'Win' }, linux: { Meta: 'Super' } }
const SYSTEM_WORDS: Readonly<Record<System, Names>> = {
  mac: { Ctrl: 'Control', Alt: 'Option', Meta: 'Command' },
  windows: { Ctrl: 'Control', Meta: 'Windows' },
  linux: { Ctrl: 'Control', Meta: 'Super' },
}

export function listCaps(hotkey: string, system: System, names?: KeyNames): readonly string[] {
  return listKeys(hotkey, system).map((key) => names?.[key] ?? SYSTEM_CAPS[system][key] ?? CAPS[key] ?? nameNumpad(key, NUMPAD_CAP))
}

export function writeCaps(hotkey: string, system: System): string {
  return listCaps(hotkey, system).join(system === 'mac' ? '' : ' ')
}

export function sayHotkey(hotkey: string, system: System, names?: KeyNames): string {
  const words = listKeys(hotkey, system).map((key) => names?.[key] ?? SYSTEM_WORDS[system][key] ?? key.replace(WORD_START, ' '))
  return words.join(' ')
}

export function writeAriaHotkey(hotkey: string, system: System): string {
  const names: Names = { Ctrl: 'Control', NumpadAdd: 'Plus' }
  return listKeys(hotkey, system)
    .map((key) => names[key] ?? nameNumpad(key, ''))
    .join(JOINT)
}

function listKeys(hotkey: string, system: System): readonly string[] {
  const { held, key } = settleChord(parseHotkey(hotkey), system)
  return [...held, key]
}

function nameNumpad(key: string, before: string): string {
  return key.startsWith(NUMPAD) ? `${before}${NUMPAD_SIGNS[key] ?? key.slice(NUMPAD.length)}` : key
}

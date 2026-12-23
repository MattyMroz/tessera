import { isSameChord, makePortable, parseHotkey, readHotkey, writeHotkey, type Chord, type HeldKey, type System } from './chord'

export type KeyPress = Pick<KeyboardEvent, 'key' | 'code' | 'ctrlKey' | 'altKey' | 'shiftKey' | 'metaKey' | 'getModifierState'>

const DEAD = 'Dead'
const ALT_GRAPH = 'AltGraph'
const PLAIN_SIGN = /^[a-z\d]$/i
const LETTER = /^\p{L}$/u
const LATIN_LETTER = /^[a-z]$/i
const LETTER_OR_DIGIT_PLACE = /^(?:Key|Digit)([A-Z\d])$/
const NUMPAD_PLACE = /^Numpad/
const FUNCTION_KEY = /^F\d+$/
const WRITTEN_NAMES: Readonly<Record<string, string>> = { '+': 'Plus', ' ': 'Space' }
const SIGN_PLACES: Readonly<Record<string, string>> = {
  Backquote: '`',
  Minus: '-',
  Equal: '=',
  BracketLeft: '[',
  BracketRight: ']',
  Backslash: '\\',
  IntlBackslash: '\\',
  Semicolon: ';',
  Quote: "'",
  Comma: ',',
  Period: '.',
  Slash: '/',
}

export function listHeld({ ctrlKey, altKey, shiftKey, metaKey }: Omit<KeyPress, 'getModifierState'>): readonly HeldKey[] {
  const held = { Ctrl: ctrlKey, Alt: altKey, Shift: shiftKey, Meta: metaKey }
  return (['Ctrl', 'Alt', 'Shift', 'Meta'] as const).filter((modifier) => held[modifier])
}

export function readPress(press: KeyPress, system: System): Chord<HeldKey> | undefined {
  const key = writesLetter(press, system) ? undefined : readHotkey(findCap(press))?.key
  return key === undefined ? undefined : { held: listHeld(press), key }
}

export function recordHotkey(press: KeyPress, system: System): string | undefined {
  const chord = readPress(press, system)
  return chord && writeHotkey(makePortable(chord, system))
}

export function isPressed(press: KeyPress, hotkey: string, system: System): boolean {
  const chord = readPress(press, system)
  return chord !== undefined && isSameChord(chord, parseHotkey(hotkey), system)
}

export function belongsToField({ key, ctrlKey, altKey, metaKey }: KeyPress): boolean {
  return !ctrlKey && !altKey && !metaKey && !FUNCTION_KEY.test(key)
}

function writesLetter(press: KeyPress, system: System): boolean {
  return system !== 'mac' && press.getModifierState(ALT_GRAPH) && [...press.key].length === 1 && !PLAIN_SIGN.test(press.key)
}

function findCap({ key, code, shiftKey, altKey }: KeyPress): string {
  const isPrinted = [...key].length === 1
  if (!isPrinted && key !== DEAD) return key
  if (NUMPAD_PLACE.test(code)) return code
  if (LATIN_LETTER.test(key)) return key
  const [, place] = LETTER_OR_DIGIT_PLACE.exec(code) ?? []
  const isOwnSign = isPrinted && !altKey && (!shiftKey || LETTER.test(key))
  const sign = isOwnSign ? key : (SIGN_PLACES[code] ?? key)
  return place ?? WRITTEN_NAMES[sign] ?? sign
}

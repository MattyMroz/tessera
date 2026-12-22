// ── Constants ─────────────────────────────────────────────────────────────────

export const MODIFIERS = ['ctrl', 'alt', 'shift', 'meta'] as const

const EITHER = 'mod'
const PLUS = 'plus'
const SPACE = 'space'
const JOINT = '+'
const NUMPAD = 'numpad'
const HELD: ReadonlySet<string> = new Set(['Control', 'Alt', 'AltGraph', 'Shift', 'Meta', 'OS', 'Super', 'Hyper', 'Fn', 'FnLock', 'CapsLock', 'NumLock', 'ScrollLock'])
const UNKNOWN: ReadonlySet<string> = new Set(['', 'Process', 'Unidentified'])
const LATIN_LETTER = /^[a-z]$/i
const LETTER_OR_DIGIT_PLACE = /^(?:Key|Digit)([A-Z\d])$/
const FUNCTION_KEY = /^f\d+$/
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
const CAPS: Readonly<Record<string, string>> = {
  ctrl: 'Ctrl',
  alt: 'Alt',
  shift: 'Shift',
  meta: 'Win',
  arrowup: '↑',
  arrowdown: '↓',
  arrowleft: '←',
  arrowright: '→',
  escape: 'Esc',
  delete: 'Del',
  insert: 'Ins',
  pageup: 'PgUp',
  pagedown: 'PgDn',
  plus: '+',
  numpadadd: 'Num +',
  numpadsubtract: 'Num -',
  numpadmultiply: 'Num *',
  numpaddivide: 'Num /',
  numpaddecimal: 'Num .',
}
const APPLE_CAPS: Readonly<Record<string, string>> = { ctrl: '⌃', alt: '⌥', shift: '⇧', meta: '⌘', enter: '↩', backspace: '⌫', delete: '⌦', tab: '⇥', escape: '⎋' }
const APPLE_NAMES: Readonly<Record<string, string>> = { alt: 'Option', meta: 'Command' }
const STANDARD_NAMES: Readonly<Record<string, string>> = {
  ctrl: 'Control',
  arrowup: 'ArrowUp',
  arrowdown: 'ArrowDown',
  arrowleft: 'ArrowLeft',
  arrowright: 'ArrowRight',
  pageup: 'PageUp',
  pagedown: 'PageDown',
}

// ── Types ─────────────────────────────────────────────────────────────────────

export type Modifier = (typeof MODIFIERS)[number]

export type KeyPress = Pick<KeyboardEvent, 'key' | 'code' | 'ctrlKey' | 'altKey' | 'shiftKey' | 'metaKey'>

export type CapNames = Readonly<Partial<Record<string, string>>>

// ── Presses ───────────────────────────────────────────────────────────────────

export function heldBy({ ctrlKey, altKey, shiftKey, metaKey }: KeyPress): Modifier[] {
  const held: Readonly<Record<Modifier, boolean>> = { ctrl: ctrlKey, alt: altKey, shift: shiftKey, meta: metaKey }
  return MODIFIERS.filter((name) => held[name])
}

function keyOf({ key, code, shiftKey, altKey }: KeyPress): string | null {
  if (HELD.has(key) || UNKNOWN.has(key)) return null
  if (code.toLowerCase().startsWith(NUMPAD)) return code.toLowerCase()
  if (LATIN_LETTER.test(key)) return key.toLowerCase()
  const [, place] = LETTER_OR_DIGIT_PLACE.exec(code) ?? []
  if (place !== undefined) return place.toLowerCase()
  const printed = key.length === 1 && !shiftKey && !altKey ? key : (SIGN_PLACES[code] ?? key)
  if (printed === JOINT) return PLUS
  return printed === ' ' ? SPACE : printed.toLowerCase()
}

export function shortcutOf(press: KeyPress): string | null {
  const key = keyOf(press)
  return key === null ? null : [...heldBy(press), key].join(JOINT)
}

// ── Shortcuts ─────────────────────────────────────────────────────────────────

function isModifier(part: string): part is Modifier {
  return MODIFIERS.some((name) => name === part)
}

export function settleShortcut(shortcut: string, apple: boolean): string {
  const parts = shortcut
    .toLowerCase()
    .split(JOINT)
    .map((part) => (part === EITHER ? (apple ? 'meta' : 'ctrl') : part))
  const held = parts.slice(0, -1)
  return [...MODIFIERS.filter((name) => held.includes(name)), ...held.filter((part) => !isModifier(part)), ...parts.slice(-1)].join(JOINT)
}

export function portableShortcut(shortcut: string, apple: boolean): string {
  const main: Modifier = apple ? 'meta' : 'ctrl'
  const parts = shortcut.split(JOINT)
  return parts.includes(main) ? [EITHER, ...parts.filter((part) => part !== main)].join(JOINT) : shortcut
}

export function isShortcut(press: KeyPress, shortcut: string, apple: boolean): boolean {
  return shortcutOf(press) === settleShortcut(shortcut, apple)
}

export function worksWhileTyping(press: KeyPress): boolean {
  return press.ctrlKey || press.altKey || press.metaKey || FUNCTION_KEY.test(press.key.toLowerCase())
}

// ── Caps ──────────────────────────────────────────────────────────────────────

function capitalized(part: string): string {
  return part.slice(0, 1).toLocaleUpperCase() + part.slice(1)
}

export function capOf(part: string, apple: boolean, names?: CapNames): string {
  const known = names?.[part] ?? (apple ? APPLE_CAPS[part] : undefined) ?? CAPS[part]
  if (known !== undefined) return known
  return part.startsWith(NUMPAD) ? `Num ${capitalized(part.slice(NUMPAD.length))}` : capitalized(part)
}

export function partsOf(shortcut: string, apple: boolean): string[] {
  return shortcut === '' ? [] : settleShortcut(shortcut, apple).split(JOINT)
}

export function capsOf(shortcut: string, apple: boolean, names?: CapNames): string[] {
  return partsOf(shortcut, apple).map((part) => capOf(part, apple, names))
}

export function standardNames(shortcut: string, apple: boolean): string {
  return partsOf(shortcut, apple)
    .map((part) => STANDARD_NAMES[part] ?? capitalized(part))
    .join(JOINT)
}

export function spokenKeys(shortcut: string, apple: boolean, names?: CapNames): string {
  return partsOf(shortcut, apple)
    .map((part) => names?.[part] ?? (apple ? APPLE_NAMES[part] : undefined) ?? STANDARD_NAMES[part] ?? capitalized(part))
    .join(' ')
}

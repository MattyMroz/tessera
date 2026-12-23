export const SYSTEMS = ['mac', 'windows', 'linux'] as const

export type System = (typeof SYSTEMS)[number]

const MODIFIERS = ['Mod', 'Ctrl', 'Alt', 'Shift', 'Meta'] as const

export type Modifier = (typeof MODIFIERS)[number]

export type HeldKey = Exclude<Modifier, 'Mod'>

export type Chord<Held extends Modifier = Modifier> = { readonly held: readonly Held[]; readonly key: string }

export const JOINT = '+'

const HELD_KEYS = ['Ctrl', 'Alt', 'Shift', 'Meta'] as const
const EDITING = ['Enter', 'Tab', 'Space', 'Backspace', 'Delete', 'Insert', 'Escape', 'Plus']
const MOVING = ['Home', 'End', 'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']
const NUMPAD_SIGNS = ['Add', 'Subtract', 'Multiply', 'Divide', 'Decimal']
const LONG_NAMES = [
  ...EDITING,
  ...MOVING,
  ...Array.from({ length: 24 }, (_, index) => `F${index + 1}`),
  ...[...Array(10).keys(), ...NUMPAD_SIGNS].map((name) => `Numpad${name}`),
]

export function readHotkey(text: string): Chord | undefined {
  const parts = text.split(JOINT)
  const key = findKey(parts.at(-1) ?? '')
  const held = parts.slice(0, -1).map((part) => findIn(MODIFIERS, part))
  if (key === undefined || held.includes(undefined)) return undefined
  return { held: MODIFIERS.filter((modifier) => held.includes(modifier)), key }
}

export function parseHotkey(text: string): Chord {
  const chord = readHotkey(text)
  if (!chord) throw new Error(`"${text}" is not a shortcut: write ${MODIFIERS.join(', ')} and then one key, as in "Mod+Shift+K", "Alt+ArrowUp", "Mod+Plus" or "F5"`)
  return chord
}

export function writeHotkey({ held, key }: Chord): string {
  return [...MODIFIERS.filter((modifier) => held.includes(modifier)), key].join(JOINT)
}

export function settleChord({ held, key }: Chord, system: System): Chord<HeldKey> {
  const main = findMain(system)
  return { held: HELD_KEYS.filter((modifier) => held.includes(modifier) || (modifier === main && held.includes('Mod'))), key }
}

export function makePortable({ held, key }: Chord<HeldKey>, system: System): Chord {
  const main = findMain(system)
  return { held: held.map((modifier) => (modifier === main ? 'Mod' : modifier)), key }
}

export function isSameChord(first: Chord, second: Chord, system: System): boolean {
  return writeHotkey(settleChord(first, system)) === writeHotkey(settleChord(second, system))
}

export function findTaken<Use extends { readonly hotkey: string }>(hotkey: string, uses: readonly Use[], system: System): Use | undefined {
  const chord = parseHotkey(hotkey)
  return uses.find((use) => isSameChord(parseHotkey(use.hotkey), chord, system))
}

function findMain(system: System): HeldKey {
  return system === 'mac' ? 'Meta' : 'Ctrl'
}

function findKey(text: string): string | undefined {
  const capital = text.toUpperCase()
  if ([...text].length !== 1) return findIn(LONG_NAMES, text)
  return [...capital].length === 1 ? capital : text
}

function findIn<Name extends string>(names: readonly Name[], text: string): Name | undefined {
  return names.find((name) => name.toLowerCase() === text.toLowerCase())
}

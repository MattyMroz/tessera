import { CHOICES, THEME, type AccentName, type OwnAccent } from './choices'

export type Accent = AccentName | OwnAccent

type WrittenAccent = { readonly name?: AccentName | typeof THEME.ownAccent.name; readonly own?: OwnAccent }

function isNamed(accent: Accent): accent is AccentName {
  return CHOICES.accent.some((name) => name === accent)
}

export function writeAccent(accent: Accent | undefined): WrittenAccent {
  if (accent === undefined) return {}
  return isNamed(accent) ? { name: accent } : { name: THEME.ownAccent.name, own: accent }
}

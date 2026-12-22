export function shownChips<T extends { readonly value: string }>(options: readonly T[], max: number | undefined, kept: readonly string[]): readonly T[] {
  if (max === undefined) return options
  const shown = options.filter(({ value }, index) => index < max || kept.includes(value))
  return options.length - shown.length > 1 ? shown : options
}

export function withKept(kept: readonly string[], chosen: readonly string[]): readonly string[] {
  const missing = chosen.filter((value) => !kept.includes(value))
  return missing.length === 0 ? kept : [...kept, ...missing]
}

export function toggled(chosen: readonly string[], value: string): string[] {
  return chosen.includes(value) ? chosen.filter((other) => other !== value) : [...chosen, value]
}

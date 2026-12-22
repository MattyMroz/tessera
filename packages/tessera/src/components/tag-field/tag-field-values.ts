// ── Types ─────────────────────────────────────────────────────────────────────

export type TagChange = { readonly tags: readonly string[]; readonly repeated: string | undefined }

// ── Tags ──────────────────────────────────────────────────────────────────────

const BREAKS = /[,;\t\r\n]+/

export function splitTags(text: string): string[] {
  return text
    .split(BREAKS)
    .map((part) => part.trim())
    .filter((part) => part !== '')
}

export function isSameTag(a: string, b: string): boolean {
  return a.toLocaleLowerCase() === b.toLocaleLowerCase()
}

export function withTags(current: readonly string[], added: readonly string[]): TagChange {
  const tags = [...current]
  let repeated: string | undefined
  for (const tag of added) {
    const known = tags.find((other) => isSameTag(other, tag))
    if (known === undefined) tags.push(tag)
    else repeated = known
  }
  return { tags, repeated }
}

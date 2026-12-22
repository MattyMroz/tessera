// ── Types ─────────────────────────────────────────────────────────────────────

export type TagOption = { readonly value: string; readonly label: string }

export type TagChange = { readonly tags: readonly string[]; readonly repeated: string | undefined }

export type TagNews = 'added' | 'removed' | 'repeated'

export type TagDraft = { readonly added: readonly string[]; readonly rest: string }

// ── Tags ──────────────────────────────────────────────────────────────────────

const BREAKS = /[,;\t\r\n]+/
const JOINT = ', '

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

export function newsOf(before: readonly string[], { tags, repeated }: TagChange): (readonly [news: TagNews, tags: readonly string[]])[] {
  const news: (readonly [TagNews, readonly string[]])[] = [
    ['added', tags.filter((tag) => !before.includes(tag))],
    ['removed', before.filter((tag) => !tags.includes(tag))],
    ['repeated', repeated === undefined ? [] : [repeated]],
  ]
  return news.filter(([, found]) => found.length > 0)
}

// ── Drafts ────────────────────────────────────────────────────────────────────

export function readTyped(text: string): TagDraft | undefined {
  if (!BREAKS.test(text)) return undefined
  const last = text.split(BREAKS).at(-1) ?? ''
  return { added: splitTags(text.slice(0, text.length - last.length)), rest: last.trimStart() }
}

export function readPasted(text: string, draft: string): TagDraft | undefined {
  return BREAKS.test(text) ? { added: splitTags(text), rest: draft } : undefined
}

export function fromOptions({ added, rest }: TagDraft, options: readonly TagOption[]): TagDraft {
  const known: string[] = []
  const unknown: string[] = []
  for (const text of added) {
    const option = options.find(({ value, label }) => isSameTag(label, text) || isSameTag(value, text))
    if (option) known.push(option.value)
    else unknown.push(text)
  }
  return { added: known, rest: [...unknown, rest].filter((part) => part !== '').join(JOINT) }
}

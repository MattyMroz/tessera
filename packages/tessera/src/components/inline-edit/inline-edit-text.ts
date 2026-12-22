// ── Types ─────────────────────────────────────────────────────────────────────

export type TextRules = { readonly required: boolean; readonly multiline: boolean }

// ── Texts ─────────────────────────────────────────────────────────────────────

const LINE_BREAKS = /\s*[\r\n]+\s*/g
const SPACES = /\s/g
const FIXED_SPACE = '\u00a0'

export function keptText(draft: string, current: string, { required, multiline }: TextRules): string {
  const text = (multiline ? draft : draft.replace(LINE_BREAKS, ' ')).trim()
  return text === '' && required ? current : text
}

export function stemLength(fileName: string): number {
  const dot = fileName.lastIndexOf('.')
  return dot > 0 && dot < fileName.length - 1 ? dot : fileName.length
}

export function unbroken(text: string): string {
  return text.replace(SPACES, FIXED_SPACE)
}

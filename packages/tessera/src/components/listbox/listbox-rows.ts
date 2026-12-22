import type { ReactNode } from 'react'

// ── Types ─────────────────────────────────────────────────────────────────────

export type ListboxOption = {
  readonly value: string
  readonly label: ReactNode
  readonly icon?: ReactNode
  readonly trail?: ReactNode
  readonly disabled?: boolean
}

export type ListboxGroup = { readonly label: string; readonly options: readonly ListboxOption[] }

export type ListboxEntry = ListboxOption | ListboxGroup

export type Block = { readonly from: number; readonly to: number }

// ── Blocks ────────────────────────────────────────────────────────────────────

export function isGroup(entry: ListboxEntry): entry is ListboxGroup {
  return 'options' in entry
}

function linesOf(entries: readonly ListboxEntry[]): (string | null)[] {
  return entries.flatMap((entry) => (isGroup(entry) ? [null, ...entry.options.map(({ value }) => value)] : [entry.value]))
}

export function blocksOf(entries: readonly ListboxEntry[], chosen: ReadonlySet<string>): Block[] {
  const blocks: Block[] = []
  let from: number | undefined
  const close = (to: number): void => {
    if (from !== undefined) blocks.push({ from, to })
    from = undefined
  }
  const lines = linesOf(entries)
  lines.forEach((value, index) => {
    const line = index + 1
    if (value !== null && chosen.has(value)) from ??= line
    else close(line)
  })
  close(lines.length + 1)
  return blocks
}

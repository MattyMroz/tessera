import type { ReactNode } from 'react'

// ── Constants ─────────────────────────────────────────────────────────────────

const START = 4
const WORD = 3
const INSIDE = 2
const ELSEWHERE = 1
const MISS = 0
const MARKS = /\p{M}/gu
const BREAKS = /[^\p{L}\p{N}]+/u
const MOST_ROWS = 8
const PEEK = 0.5

// ── Types ─────────────────────────────────────────────────────────────────────

export type CommandOption = {
  readonly id: string
  readonly label: string
  readonly words?: string
  readonly icon?: ReactNode
  readonly hint?: ReactNode
  readonly keys?: readonly string[]
  readonly disabled?: boolean
  readonly page?: CommandPage
  readonly onSelect?: () => void
}

export type CommandGroup = { readonly label?: string; readonly options: readonly CommandOption[] }

export type CommandPage = {
  readonly title: string
  readonly back: string
  readonly placeholder: string
  readonly groups: readonly CommandGroup[]
}

export type CommandRecent = { readonly label: string; readonly ids: readonly string[] }

// ── Scores ────────────────────────────────────────────────────────────────────

export function folded(text: string): string {
  return text.toLocaleLowerCase().normalize('NFD').replace(MARKS, '').replaceAll('ł', 'l')
}

function wordsOf(text: string): string[] {
  return folded(text).split(BREAKS).filter(Boolean)
}

function scoreOfTerm(term: string, label: string, elsewhere: string): number {
  if (label.startsWith(term)) return START
  if (label.split(BREAKS).some((word) => word.startsWith(term))) return WORD
  if (label.includes(term)) return INSIDE
  return elsewhere.includes(term) ? ELSEWHERE : MISS
}

function scoreOf({ label, words }: CommandOption, group: string, terms: readonly string[]): number {
  const name = folded(label)
  const elsewhere = folded(`${words ?? ''} ${group}`)
  const scores = terms.map((term) => scoreOfTerm(term, name, elsewhere))
  return scores.includes(MISS) ? MISS : scores.reduce((sum, score) => sum + score, 0)
}

// ── Groups ────────────────────────────────────────────────────────────────────

export function searchGroups(groups: readonly CommandGroup[], query: string): readonly CommandGroup[] {
  const terms = wordsOf(query)
  if (terms.length === 0) return groups
  return groups
    .map((group) => {
      const found = group.options
        .map((option) => ({ option, score: scoreOf(option, group.label ?? '', terms) }))
        .filter(({ score }) => score > MISS)
        .toSorted((a, b) => b.score - a.score)
      return { group: { ...group, options: found.map(({ option }) => option) }, best: found[0]?.score ?? MISS }
    })
    .filter(({ best }) => best > MISS)
    .toSorted((a, b) => b.best - a.best)
    .map(({ group }) => group)
}

export function recentFirst(groups: readonly CommandGroup[], recent: CommandRecent | undefined): readonly CommandGroup[] {
  const known = new Map(groups.flatMap(({ options }) => options.map((option) => [option.id, option] as const)))
  const options = (recent?.ids ?? []).flatMap((id) => known.get(id) ?? [])
  if (!recent || options.length === 0) return groups
  const shown = new Set(options)
  const rest = groups.map((group) => ({ ...group, options: group.options.filter((option) => !shown.has(option)) }))
  return [{ label: recent.label, options }, ...rest.filter((group) => group.options.length > 0)]
}

export function pagesAt(groups: readonly CommandGroup[], path: readonly string[]): readonly CommandPage[] {
  const [id, ...rest] = path
  const page = groups.flatMap(({ options }) => options).find((option) => option.id === id)?.page
  return page ? [page, ...pagesAt(page.groups, rest)] : []
}

// ── Rows ──────────────────────────────────────────────────────────────────────

export function optionsIn(groups: readonly CommandGroup[]): number {
  return groups.reduce((sum, { options }) => sum + options.length, 0)
}

export function rowsShown(groups: readonly CommandGroup[], wanted: number | undefined): number {
  if (wanted !== undefined) return wanted + PEEK
  const rows = optionsIn(groups) + groups.filter(({ label }) => label !== undefined).length
  return rows === 0 || rows > MOST_ROWS ? MOST_ROWS + PEEK : rows
}

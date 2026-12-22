import type { ReactNode } from 'react'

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
  readonly placeholder?: string
  readonly groups: readonly CommandGroup[]
}

// ── Scores ────────────────────────────────────────────────────────────────────

const START = 4
const WORD = 3
const INSIDE = 2
const ELSEWHERE = 1
const MISS = 0
const MARKS = /\p{M}/gu
const BREAKS = /[^\p{L}\p{N}]+/u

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
  const homes = new Map(groups.flatMap((group) => group.options.map(({ id }) => [id, group] as const)))
  return groups
    .map((group) => {
      const found = group.options
        .filter(({ id }) => homes.get(id) === group)
        .map((option) => ({ option, score: scoreOf(option, group.label ?? '', terms) }))
        .filter(({ score }) => score > MISS)
        .toSorted((a, b) => b.score - a.score)
      return { group: { ...group, options: found.map(({ option }) => option) }, best: found[0]?.score ?? MISS }
    })
    .filter(({ best }) => best > MISS)
    .toSorted((a, b) => b.best - a.best)
    .map(({ group }) => group)
}

export function rowsIn(groups: readonly CommandGroup[]): number {
  return groups.reduce((rows, { label, options }) => rows + options.length + (label === undefined ? 0 : 1), 0)
}

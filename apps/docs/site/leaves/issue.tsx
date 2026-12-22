'use client'

import { createContext, use, useState, type ReactNode } from 'react'

// ── Types ─────────────────────────────────────────────────────────────────────

export type PageKind = 'cover' | 'contents' | 'letter' | 'story' | 'photo'

export type IssuePage = { readonly id: string; readonly title: string; readonly kind: PageKind }

export type PageStyle = { readonly columns: string; readonly margin: number; readonly picture: number; readonly numbers: boolean }

export type Step = { readonly id: string; readonly text: string; readonly style: PageStyle }

type Issue = {
  readonly page: IssuePage
  readonly number: number
  readonly showPage: (number: number) => void
  readonly style: PageStyle
  readonly changeStyle: (part: Partial<PageStyle>, text: string) => void
  readonly steps: readonly Step[]
  readonly goBack: (step: string) => void
  readonly noted: boolean
  readonly setNoted: (noted: boolean) => void
}

// ── Pages ─────────────────────────────────────────────────────────────────────

const COVER: IssuePage = { id: 'page-1', title: 'Cover', kind: 'cover' }

const STORIES: readonly (readonly [title: string, kind: PageKind])[] = [
  ['Contents', 'contents'],
  ['Letter from the editor', 'letter'],
  ['The night baker', 'story'],
  ['Bread at four in the morning', 'photo'],
  ['Tram number nine', 'story'],
  ['The last stop', 'photo'],
  ['A window on the third floor', 'story'],
  ['Snow on the bridge', 'photo'],
  ['Seven coats', 'story'],
  ['Where the river freezes', 'story'],
  ['Thank you', 'letter'],
]

export const PAGES: readonly IssuePage[] = [COVER, ...STORIES.map(([title, kind], index) => ({ id: `page-${index + 2}`, title, kind }))]

const FIRST_PAGE = 4
const START: Step = { id: 'step-1', text: 'Open the issue', style: { columns: '2', margin: 32, picture: 45, numbers: true } }

// ── Issue ─────────────────────────────────────────────────────────────────────

const IssueContext = createContext<Issue | null>(null)

export function IssueProvider({ children }: { readonly children: ReactNode }) {
  const [number, showPage] = useState(FIRST_PAGE)
  const [steps, setSteps] = useState<readonly Step[]>([START])
  const [noted, setNoted] = useState(true)
  const { style } = steps.at(-1) ?? START

  const changeStyle = (part: Partial<PageStyle>, text: string): void =>
    setSteps((before) => {
      const last = before.at(-1) ?? START
      const next = { ...last, text, style: { ...last.style, ...part } }
      return last.text === text ? [...before.slice(0, -1), next] : [...before, { ...next, id: `step-${before.length + 1}` }]
    })

  const goBack = (step: string): void => setSteps((before) => before.slice(0, before.findIndex(({ id }) => id === step) + 1))

  return <IssueContext value={{ page: PAGES[number - 1] ?? COVER, number, showPage, style, changeStyle, steps, goBack, noted, setNoted }}>{children}</IssueContext>
}

export function useIssue(): Issue {
  const issue = use(IssueContext)
  if (!issue) throw new Error('useIssue needs an IssueProvider above it')
  return issue
}

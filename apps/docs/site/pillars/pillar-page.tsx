import { Text } from '@mattymroz/tessera/text'
import type { ReactNode } from 'react'
import { DocPage, DocSection } from '../page-parts'
import { ReviewButton } from '../review'
import { Pairs, type Pair } from './pairs'
import { pillarOf, type PillarName } from './pillars'
import { ValueTable, type ValueTableProps } from './value-table'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Lesson = { readonly id: string; readonly title: string; readonly text: string; readonly content: ReactNode }

export type PillarPageProps = {
  readonly name: PillarName
  readonly preview: ReactNode
  readonly rule: { readonly text: string; readonly content: ReactNode }
  readonly lessons?: readonly Lesson[]
  readonly pairs: readonly Pair[]
  readonly versions: ReactNode
  readonly values: Omit<ValueTableProps, 'pillar'>
  readonly change: { readonly text: string; readonly content: ReactNode }
}

// ── Page ──────────────────────────────────────────────────────────────────────

export function PillarPage({ name, preview, rule, lessons = [], pairs, versions, values, change }: PillarPageProps) {
  const { title, text } = pillarOf(name)
  const sections = [
    { id: 'preview', title: 'Preview' },
    { id: 'rule', title: 'The rule' },
    ...lessons.map((lesson) => ({ id: lesson.id, title: lesson.title })),
    { id: 'pairs', title: 'Do and don’t' },
    { id: 'choose', title: 'Choose' },
    { id: 'values', title: 'All values' },
    { id: 'change', title: 'Change it' },
  ]

  return (
    <DocPage title={title} summary={text} sections={sections} action={<ReviewButton name={`pillar-${name}`} title={title} />}>
      <section id="preview" aria-label="Preview" className="scroll-mt-24">
        {preview}
      </section>

      <DocSection id="rule" title="The rule">
        <Text as="p" variant="lead">
          {rule.text}
        </Text>
        {rule.content}
      </DocSection>

      {lessons.map((lesson) => (
        <DocSection key={lesson.id} id={lesson.id} title={lesson.title} text={lesson.text}>
          {lesson.content}
        </DocSection>
      ))}

      <DocSection id="pairs" title="Do and don’t">
        <Pairs pairs={pairs} />
      </DocSection>

      <DocSection id="choose" title="Choose" text="Every version changes only its own sample. The rest of the site stays as it is until you choose.">
        {versions}
      </DocSection>

      <DocSection id="values" title="All values" text="Read from this browser, in the theme you see. Press a name to copy it.">
        <ValueTable pillar={name} {...values} />
      </DocSection>

      <DocSection id="change" title="Change it" text={change.text}>
        {change.content}
      </DocSection>
    </DocPage>
  )
}

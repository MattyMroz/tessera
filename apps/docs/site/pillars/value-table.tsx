import { Heading } from '@mattymroz/tessera/heading'
import { Separator } from '@mattymroz/tessera/separator'
import { Text } from '@mattymroz/tessera/text'
import ArrowRight from 'lucide-react/icons/arrow-right'
import type { ReactNode } from 'react'
import { PAGES } from '../../content'
import { LinkButton } from '../link-button'
import { CopyName } from './copy-name'
import type { PillarValue } from './paint'
import { outputsOf } from './pillar-source'
import type { PillarName } from './pillars'
import { ValueReader, type AxisSwitch } from './value-reader'

// ── Types ─────────────────────────────────────────────────────────────────────

export type ValueNote = {
  readonly draw: (name: PillarValue) => ReactNode
  readonly text: string
  readonly used: string
}

export type ValueGroup = { readonly title: string; readonly values: Readonly<Record<PillarValue, ValueNote>> }

export type ValueTableProps = {
  readonly pillar: PillarName
  readonly groups: readonly ValueGroup[]
  readonly at?: AxisSwitch
}

// ── Rows ──────────────────────────────────────────────────────────────────────

function UsedBy({ element }: { readonly element: string }) {
  const page = PAGES.find(({ doc }) => doc.name === element)
  if (!page) return null
  return (
    <LinkButton href={`/components/${element}`} size="sm" hug variant="ghost" iconEnd={<ArrowRight />}>
      {page.doc.title}
    </LinkButton>
  )
}

function Row({ name, note }: { readonly name: PillarValue; readonly note: ValueNote }) {
  return (
    <li className="flex flex-col gap-card-small">
      <Separator />
      <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-x-card gap-y-group @2xl:grid-cols-[4.5rem_minmax(0,6fr)_minmax(0,7fr)_7rem]">
        <span aria-hidden="true" className="flex h-12 items-center justify-center overflow-clip">
          {note.draw(name)}
        </span>
        <div className="flex min-w-0 flex-col items-start gap-inset">
          <CopyName name={name} />
          <span data-shown={name} className="line-clamp-2 min-h-5 px-group" />
        </div>
        <div className="col-start-2 @2xl:col-start-auto">
          <Text as="p" variant="description">
            {note.text}
          </Text>
        </div>
        <div className="col-start-2 -mx-group @2xl:col-start-auto @2xl:mx-0">
          <UsedBy element={note.used} />
        </div>
      </div>
    </li>
  )
}

// ── Table ─────────────────────────────────────────────────────────────────────

export function ValueTable({ pillar, groups, at }: ValueTableProps) {
  const outputs = outputsOf(pillar)
  const notes = new Map(groups.flatMap(({ values }) => Object.entries(values)))
  const unknown = outputs.filter((name) => !notes.has(name))
  return (
    <ValueReader {...(at ? { at } : {})}>
      {groups.map(({ title, values }) => (
        <section key={title} className="flex flex-col gap-card-small">
          <Heading level={3}>{title}</Heading>
          <ul className="flex flex-col gap-card-small">
            {Object.entries(values)
              .filter(([name]) => outputs.includes(name))
              .map(([name, note]) => (
                <Row key={name} name={name as PillarValue} note={note} />
              ))}
          </ul>
        </section>
      ))}
      {unknown.length > 0 && (
        <section className="flex flex-col gap-card-small">
          <Heading level={3}>New in the pillar, not described here yet</Heading>
          <div className="flex flex-wrap gap-group">
            {unknown.map((name) => (
              <CopyName key={name} name={name} />
            ))}
          </div>
        </section>
      )}
    </ValueReader>
  )
}

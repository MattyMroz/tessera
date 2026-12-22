import type { Metadata } from 'next'
import { DocPage, DocSection } from '../../../../site/page-parts'
import { CARD_SAMPLES } from '../../../../site/pillars/card-samples'
import { LinkCard } from '../../../../site/pillars/link-card'
import { pillarsReadBy } from '../../../../site/pillars/pillar-source'
import { pillarOf, PILLARS, type PillarName } from '../../../../site/pillars/pillars'

export const metadata: Metadata = { title: 'Pillars' }

const SECTIONS = [
  { id: 'all', title: 'All pillars' },
  { id: 'order', title: 'Who reads whom' },
]

const WIDE: ReadonlySet<PillarName> = new Set(['color', 'motion'])

const WORDS = new Intl.ListFormat('en', { type: 'conjunction' })

function sentences(): string {
  const readings = PILLARS.map(({ name, title }) => ({ title, reads: pillarsReadBy(name).map((other) => pillarOf(other).title.toLowerCase()) }))
  const alone = readings.filter(({ reads }) => reads.length === 0).map(({ title }, index) => (index === 0 ? title : title.toLowerCase()))
  const others = readings.filter(({ reads }) => reads.length > 0).map(({ title, reads }) => `${title} reads ${WORDS.format(reads)}.`)
  return `${WORDS.format(alone)} stand on their own. ${others.join(' ')} No pillar reads one that reads it back.`
}

export default function PillarsPage() {
  return (
    <DocPage title="Pillars" summary="A few files hold every number and color in Tessera. An element never brings its own, so one change reaches all of them." sections={SECTIONS}>
      <section id="all" aria-label="All pillars" className="@container scroll-mt-24">
        <div className="grid grid-cols-1 gap-card @md:grid-cols-2 @2xl:grid-cols-3">
          {PILLARS.map(({ name, title, text, ready }) => {
            const Sample = CARD_SAMPLES[name]
            return (
              <div key={name} className={WIDE.has(name) ? 'grid grid-cols-1 @md:col-span-2' : 'grid grid-cols-1'}>
                <LinkCard href={ready ? `/docs/pillars/${name}` : undefined} title={title} text={text}>
                  <Sample />
                </LinkCard>
              </div>
            )
          })}
        </div>
      </section>
      <DocSection id="order" title="Who reads whom">
        <p className="max-w-[60ch]">{sentences()}</p>
      </DocSection>
    </DocPage>
  )
}

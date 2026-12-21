import type { Metadata } from 'next'
import { DocPage, DocSection } from '../../../../site/page-parts'
import { LOGOS } from '../../../../site/logos'

export const metadata: Metadata = { title: 'Logo' }

const SECTIONS = LOGOS.map(({ id, title }) => ({ id: id.toLowerCase(), title: `${id}. ${title}` }))
const SIZES = ['size-24', 'size-12', 'size-6', 'size-4'] as const

export default function LogoPage() {
  return (
    <DocPage title="Logo" summary="Four drafts of a mark, each at 96, 48, 24 and 16 px. The site wears draft A until one is chosen." sections={SECTIONS}>
      {LOGOS.map(({ id, title, good, bad, Shown }) => (
        <DocSection key={id} id={id.toLowerCase()} title={`${id}. ${title}`}>
          <div data-recipe="surface" data-level="sunken" data-variant="stage" className="min-h-40">
            <div className="flex flex-wrap items-end justify-center gap-8">
              {SIZES.map((size) => (
                <div key={size} className={size}>
                  <Shown />
                </div>
              ))}
            </div>
          </div>
          <ul className="flex flex-col gap-inset">
            <li>{`+ ${good}`}</li>
            <li>{`− ${bad}`}</li>
          </ul>
        </DocSection>
      ))}
    </DocPage>
  )
}

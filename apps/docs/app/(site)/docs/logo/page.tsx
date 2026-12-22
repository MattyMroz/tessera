import { Badge } from '@mattymroz/tessera/badge'
import { Heading } from '@mattymroz/tessera/heading'
import type { Metadata } from 'next'
import { AppIcon, LOGOS, Mark } from '../../../../site/logos'
import { DocPage, DocSection } from '../../../../site/page-parts'
import { FavouriteButton } from '../../../../site/review'

export const metadata: Metadata = { title: 'Logo' }

const SECTIONS = LOGOS.map(({ id, title }) => ({ id: id.toLowerCase(), title: `${id}. ${title}` }))
const SIZES = ['size-24', 'size-12', 'size-6', 'size-4'] as const

export default function LogoPage() {
  return (
    <DocPage title="Logo" summary="The second round, drawn from tiles that fit. Each mark at 96, 48, 24 and 16 px, beside the name and as the icon of an app." sections={SECTIONS}>
      {LOGOS.map(({ id, title, good, bad, pick, shape }) => (
        <DocSection key={id} id={id.toLowerCase()} title={`${id}. ${title}`}>
          <div data-recipe="surface" data-level="sunken" data-variant="stage" className="min-h-56">
            <div className="flex flex-wrap items-center justify-center gap-10">
              {SIZES.map((size) => (
                <div key={size} className={size}>
                  <Mark shape={shape} />
                </div>
              ))}
              <div className="flex items-center gap-group">
                <div className="size-8">
                  <Mark shape={shape} />
                </div>
                <Heading level={3} variant="display">
                  Tessera
                </Heading>
              </div>
              <div className="size-24">
                <AppIcon shape={shape} />
              </div>
            </div>
          </div>
          <div className="flex min-h-7 items-center gap-group">
            {pick && <Badge size="sm">Recommended</Badge>}
            <div className="ml-auto">
              <FavouriteButton name="logo" variant={id} />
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

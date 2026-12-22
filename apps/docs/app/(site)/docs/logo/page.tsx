import { Badge } from '@mattymroz/tessera/badge'
import { DescriptionItem, DescriptionList } from '@mattymroz/tessera/description-list'
import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { AppIcon, Construction, EARLIER_LOGOS, Mark, NEW_LOGOS, radiiOf, type NewLogo, type Shape } from '../../../../site/logos'
import { DocPage, DocSection } from '../../../../site/page-parts'
import { ColorScope } from '../../../../site/pillars/color-scope'
import { Scope } from '../../../../site/pillars/paint'
import { Stage } from '../../../../site/pillars/stage'
import { FavouriteButton } from '../../../../site/review'

export const metadata: Metadata = { title: 'Logo' }

// ── Constants ─────────────────────────────────────────────────────────────────

const SIZES = ['size-24', 'size-12', 'size-6', 'size-4', 'size-3'] as const
const MODES = ['light', 'dark'] as const
const HAIRLINE = { '--_hairline': '0 0 0 var(--ts-shape-stroke) var(--ts-color-separator)' } as const
const SECTIONS = [
  { id: 'all', title: 'Side by side' },
  ...NEW_LOGOS.map(({ id, title }) => ({ id: id.toLowerCase(), title: `${id}. ${title}` })),
  { id: 'earlier', title: 'Earlier' },
]

// ── Parts ─────────────────────────────────────────────────────────────────────


function InUse({ shape }: { readonly shape: Shape }) {
  return (
    <div className="flex flex-col gap-10 p-6 sm:p-8">
      <div className="flex items-center gap-group">
        <span className="block size-6 flex-none">
          <Mark shape={shape} />
        </span>
        <span data-recipe="text" data-variant="title">
          Tessera
        </span>
      </div>
      <div className="flex items-end gap-4">
        {SIZES.map((size) => (
          <span key={size} className={`block flex-none ${size}`}>
            <Mark shape={shape} />
          </span>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <span className="block size-16 flex-none">
          <AppIcon shape={shape} />
        </span>
        <span className="ml-2 block size-9 flex-none">
          <Mark shape={shape} />
        </span>
        <span data-recipe="text" data-variant="display">
          Tessera
        </span>
      </div>
    </div>
  )
}

function BothModes({ children }: { readonly children: ReactNode }) {
  return (
    <Scope className="grid overflow-clip md:grid-cols-2" values={HAIRLINE} paint={{ borderRadius: '--ts-space-card', boxShadow: '--_hairline' }}>
      {MODES.map((mode) => (
        <ColorScope key={mode} mode={mode} data-recipe="surface" data-variant="page" className="block">
          {children}
        </ColorScope>
      ))}
    </Scope>
  )
}

function Verdict({ id, good, bad, children }: { readonly id: string; readonly good: readonly string[]; readonly bad: readonly string[]; readonly children?: ReactNode }) {
  return (
    <>
      <div className="flex min-h-7 flex-wrap items-center gap-group">
        {children}
        <div className="ml-auto">
          <FavouriteButton name="logo" variant={id} />
        </div>
      </div>
      <ul className="flex flex-col gap-inset">
        {good.map((text) => (
          <li key={text}>{`+ ${text}`}</li>
        ))}
        {bad.map((text) => (
          <li key={text}>
            <Text variant="description">{`− ${text}`}</Text>
          </li>
        ))}
      </ul>
    </>
  )
}

// ── Sections ──────────────────────────────────────────────────────────────────

function Proposal({ logo }: { readonly logo: NewLogo }) {
  const { id, title, idea, says, shape, across, joins, why, good, bad } = logo
  return (
    <DocSection id={id.toLowerCase()} title={`${id}. ${title}`} text={`${idea} ${says}`}>
      <div className="grid gap-card md:grid-cols-2">
        <Stage>
          <div className="my-8 size-50">
            <Mark shape={shape} />
          </div>
        </Stage>
        <Stage>
          <div className="size-67">
            <Construction logo={logo} />
          </div>
        </Stage>
      </div>
      <BothModes>
        <InUse shape={shape} />
      </BothModes>
      <Verdict id={id} good={good} bad={bad}>
        {why !== undefined && (
          <>
            <Badge size="sm">Recommended</Badge>
            <Text variant="description">{why}</Text>
          </>
        )}
      </Verdict>
      <DescriptionList>
        <DescriptionItem label="Grid">{`${across.join(' + ')} = ${shape.grid} units, the gap is 1`}</DescriptionItem>
        <DescriptionItem label="Corners">{`${radiiOf(shape).join(', ')} units`}</DescriptionItem>
        <DescriptionItem label="In motion">{joins}</DescriptionItem>
      </DescriptionList>
    </DocSection>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function LogoPage() {
  return (
    <DocPage
      title="Logo"
      summary="The third round: four marks made of tiles that fit together. All of them sit on a grid of 13 units, and the gap between two tiles is always one unit."
      sections={SECTIONS}
    >
      <DocSection id="all" title="Side by side" text="Each mark has its drawing below. Circles make the corners, and the wide band is the gap.">
        <Stage>
          <div className="grid w-full grid-cols-2 gap-y-10 py-6 sm:grid-cols-4">
            {NEW_LOGOS.map(({ id, title, shape }) => (
              <figure key={id} className="flex flex-col items-center gap-5">
                <div className="size-28">
                  <Mark shape={shape} />
                </div>
                <figcaption>
                  <Text variant="label">{`${id}. ${title}`}</Text>
                </figcaption>
              </figure>
            ))}
          </div>
        </Stage>
      </DocSection>
      {NEW_LOGOS.map((logo) => (
        <Proposal key={logo.id} logo={logo} />
      ))}
      <DocSection
        id="earlier"
        title="Earlier"
        text="Two marks from the last round. E gave the new ones their corners, wide outside and tight at the gap. G gave them an open shape made of few parts."
      >
        {EARLIER_LOGOS.map(({ id, title, shape, good, bad }) => (
          <div key={id} className="flex flex-col gap-4 pt-4">
            <Heading level={3}>{`${id}. ${title}`}</Heading>
            <BothModes>
              <InUse shape={shape} />
            </BothModes>
            <Verdict id={id} good={good} bad={bad} />
          </div>
        ))}
      </DocSection>
    </DocPage>
  )
}

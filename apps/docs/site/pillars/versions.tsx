import { Badge } from '@mattymroz/tessera/badge'
import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import type { ReactNode } from 'react'
import { FavouriteButton } from '../review'
import type { PillarName } from './pillars'
import { Stage, type StageHeight } from './stage'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Version = {
  readonly id: string
  readonly title: string
  readonly good: string
  readonly bad: string
  readonly pick?: true
  readonly sample: ReactNode
}

export type VersionsProps = {
  readonly name: `pillar-${PillarName}` | `pillar-${PillarName}-${string}`
  readonly question?: string
  readonly text?: string
  readonly height?: StageHeight
  readonly versions: readonly Version[]
}

// ── Versions ──────────────────────────────────────────────────────────────────

function VersionCard({ name, version, height, level }: { readonly name: string; readonly version: Version; readonly height: StageHeight; readonly level: 3 | 4 }) {
  const { id, title, good, bad, pick, sample } = version
  return (
    <li className="row-span-3 grid min-w-0 grid-cols-1 grid-rows-subgrid gap-y-group">
      <div className="grid grid-cols-1">
        <Stage height={height}>{sample}</Stage>
      </div>
      <div className="flex min-h-7 flex-wrap items-center gap-group">
        <Heading level={level}>{`${id}. ${title}`}</Heading>
        {pick && <Badge size="sm">Recommended</Badge>}
        <div className="ml-auto">
          <FavouriteButton name={name} variant={id} />
        </div>
      </div>
      <div className="flex flex-col gap-inset">
        <Text as="p">{`+ ${good}`}</Text>
        <Text as="p" variant="description">{`− ${bad}`}</Text>
      </div>
    </li>
  )
}

export function Versions({ name, question, text, height, versions }: VersionsProps) {
  return (
    <div className="flex flex-col gap-card">
      {question !== undefined && (
        <div className="flex flex-col gap-group">
          <Heading level={3}>{question}</Heading>
          {text !== undefined && (
            <Text as="p" variant="description">
              {text}
            </Text>
          )}
        </div>
      )}
      <ul className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {versions.map((version) => (
          <VersionCard key={version.id} name={name} version={version} height={height ?? 'medium'} level={question === undefined ? 3 : 4} />
        ))}
      </ul>
    </div>
  )
}

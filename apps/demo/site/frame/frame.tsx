'use client'

import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Link } from '@mattymroz/tessera/link'
import { Splitter } from '@mattymroz/tessera/splitter'
import { Tree, type TreeItem } from '@mattymroz/tessera/tree'
import { usePathname, useRouter } from 'next/navigation'
import type { ReactNode } from 'react'
import { Logo } from '../logo/logo'
import { Switches } from './switches'

type FrameProps = { readonly pages: readonly TreeItem[]; readonly children: ReactNode }

const NAVIGATION = 0.2

export function Frame({ pages, children }: FrameProps) {
  const path = usePathname()
  const { push } = useRouter()
  return (
    <Group axis="column" gap="stack">
      <Group spread>
        <Link href="/" aria-label="Tessera">
          <Logo height="1.5em" />
        </Link>
        <Switches />
      </Group>
      <Splitter
        label="Contents"
        defaultValue={NAVIGATION}
        leastStart="side"
        leastEnd="medium"
        start={
          <Card>
            <Tree label="Contents" items={pages} defaultOpenItems={pages.map(({ id }) => id)} value={path} onValueChange={(id) => id.startsWith('/') && push(id)} />
          </Card>
        }
        end={children}
      />
    </Group>
  )
}

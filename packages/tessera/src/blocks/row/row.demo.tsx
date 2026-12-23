'use client'

import { Mark } from '@mattymroz/tessera/blocks/mark'
import { Pill } from '@mattymroz/tessera/blocks/pill'
import { Row, RowGroup, Rows, RowTitle } from '@mattymroz/tessera/blocks/row'
import { Split } from '@mattymroz/tessera/blocks/split'
import { Card } from '@mattymroz/tessera/card'
import ChevronRight from 'lucide-react/icons/chevron-right'
import Copy from 'lucide-react/icons/copy'
import Trash2 from 'lucide-react/icons/trash-2'

const LIVE = { 'data-press': '', tabIndex: 0 } as const

export function Preview() {
  return (
    <Card title="Rows">
      <Rows>
        <Pill look="hover" />
        <Row {...LIVE} icon={<Copy />} end="Ctrl D">
          Duplicate
        </Row>
        <Row {...LIVE} iconEnd={<ChevronRight />}>
          Share
        </Row>
        <Row {...LIVE} icon={<Mark look="check" />} description="Every page waits on this computer" end="8 MB">
          Read offline
        </Row>
        <Split />
        <Row {...LIVE} icon={<Trash2 />} tone="danger" end="Del">
          Delete
        </Row>
      </Rows>
    </Card>
  )
}

export function Chosen() {
  return (
    <Card title="Chosen">
      <Rows>
        <Pill look="chosen" />
        <Pill look="hover" />
        <RowGroup role="group">
          <RowTitle>Library</RowTitle>
          <Row {...LIVE} end="12">
            Reading
          </Row>
          <Row {...LIVE} data-chosen="" end="4">
            Finished
          </Row>
        </RowGroup>
        <RowGroup role="group">
          <RowTitle>Shared</RowTitle>
          <Row {...LIVE} lines="many" description="Everybody who has the link sees it, and nobody can change it">
            A list with a name that is long enough to take more than one line in a card as narrow as this one
          </Row>
          <Row aria-disabled="true">Off</Row>
        </RowGroup>
      </Rows>
    </Card>
  )
}

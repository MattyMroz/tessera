'use client'

import { Mark } from '@mattymroz/tessera/blocks/mark'
import { Pill } from '@mattymroz/tessera/blocks/pill'
import { Row, ROW_MAIN, ROW_PANEL, RowColumn, RowEmpty, RowGroup, Rows, RowSection, RowTitle } from '@mattymroz/tessera/blocks/row'
import { Split } from '@mattymroz/tessera/blocks/split'
import { View } from '@mattymroz/tessera/blocks/view'
import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'

import ChevronDown from 'lucide-react/icons/chevron-down'
import ChevronRight from 'lucide-react/icons/chevron-right'
import Copy from 'lucide-react/icons/copy'
import Ellipsis from 'lucide-react/icons/ellipsis'
import File from 'lucide-react/icons/file'
import Folder from 'lucide-react/icons/folder'
import Trash2 from 'lucide-react/icons/trash-2'

const LIVE = { 'data-press': '', tabIndex: 0 } as const
const FOLDERS = ['Series', 'Night train', 'Chapter 12', 'Pages', 'Drawings']
const SERIES = [
  { name: 'Night train', state: 'Reading', chapters: 364 },
  { name: 'A series with a name that is too long for its column', state: 'On hold', chapters: 8 },
  { name: 'Blue hour', state: 'Finished', chapters: 1162 },
]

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

function branchesTo(level: number) {
  return Array.from({ length: level }, (_, index) => <span key={index} />)
}

export function Levels() {
  return (
    <Card title="Levels">
      <Rows>
        <Pill look="hover" />
        {FOLDERS.map((name, level) => (
          <Row
            {...LIVE}
            key={name}
            level={level}
            aria-expanded={level < FOLDERS.length - 1}
            toggle={
              <Mark look="icon" data-press="">
                <ChevronRight />
              </Mark>
            }
            branches={branchesTo(level)}
            icon={<Folder />}
            end={String(level * 7 + 5)}
            actions={<Button variant="ghost" icon={<Ellipsis />} label={`More about ${name}`} />}
          >
            {name}
          </Row>
        ))}
        <Row {...LIVE} level={2} toggle={<Mark look="icon" />} branches={branchesTo(2)} icon={<File />}>
          A note with a long name that does not fit
        </Row>
      </Rows>
    </Card>
  )
}

export function Sections() {
  const chevron = (
    <Mark look="icon">
      <ChevronDown />
    </Mark>
  )
  return (
    <Card title="Sections">
      <Rows>
        <RowSection panel={<div {...ROW_PANEL}>Pages, bubbles and letters. Everything that the reader sees on one screen.</div>}>
          <Row {...LIVE} aria-expanded toggle={chevron} end="24">
            What is a chapter?
          </Row>
        </RowSection>
        <RowSection>
          <Row {...LIVE} aria-expanded={false} toggle={chevron}>
            Who can read it?
          </Row>
        </RowSection>
      </Rows>
    </Card>
  )
}

export function Columns() {
  return (
    <Card title="Columns">
      <View axis="both">
        <Rows columns={['hug', 'fill', 'hug', 0.5]} height="bar">
          <Row
            head
            column={
              <>
                <RowColumn>{null}</RowColumn>
                <RowColumn>
                  <button {...ROW_MAIN}>Name</button>
                </RowColumn>
                <RowColumn>State</RowColumn>
                <RowColumn numeric>Chapters</RowColumn>
              </>
            }
          />
          <RowGroup role="rowgroup">
            <Pill look="chosen" />
            <Pill look="hover" />
            {SERIES.map(({ name, state, chapters }) => (
              <Row
                key={name}
                data-press=""
                data-chosen={state === 'On hold' ? '' : undefined}
                actions={<Button variant="ghost" icon={<Ellipsis />} label={`More about ${name}`} />}
                column={
                  <>
                    <RowColumn>
                      <Mark look="check" frame="square" aria-checked={state === 'On hold'} />
                    </RowColumn>
                    <RowColumn>
                      <button {...ROW_MAIN}>{name}</button>
                    </RowColumn>
                    <RowColumn>{state}</RowColumn>
                    <RowColumn numeric>{chapters}</RowColumn>
                  </>
                }
              />
            ))}
          </RowGroup>
        </Rows>
      </View>
    </Card>
  )
}

export function TwoControls() {
  return (
    <Card title="Two controls in one row">
      <Rows>
        <Pill look="hover" />
        <Row data-press="" icon={<File />} end="Today" actions={<Button variant="ghost" icon={<Trash2 />} label="Delete the page" />}>
          <button {...ROW_MAIN}>The whole row opens the page</button>
        </Row>
        <Row data-press="" icon={<File />} end="Monday" actions={<Button variant="soft">Restore</Button>}>
          <button {...ROW_MAIN}>Page 2</button>
        </Row>
        <RowEmpty>Nothing else is here.</RowEmpty>
      </Rows>
    </Card>
  )
}

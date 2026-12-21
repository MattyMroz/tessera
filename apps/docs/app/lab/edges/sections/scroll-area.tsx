'use client'

import { Card } from '@mattymroz/tessera/card'
import { SCROLL_BARS, ScrollArea } from '@mattymroz/tessera/scroll-area'
import { Text } from '@mattymroz/tessera/text'
import { useId } from 'react'
import { Edge, LONG } from '../edge'

const ADDRESS = 'https://example.com/volumes/12/chapters/0012/pages/0003/bubbles?language=pl-PL'
const CHAPTERS = Array.from({ length: 40 }, (_, index) => `Chapter ${index + 1}`)

function Areas() {
  const id = useId()
  return (
    <>
      <div className="w-full">
        <ScrollArea aria-label={`Nothing inside ${id}`} maxHeight={80}>
          {null}
        </ScrollArea>
      </div>
      <div className="w-full">
        <ScrollArea aria-label={`Nothing to scroll ${id}`} maxHeight={80} bar="always">
          <Text as="p">A</Text>
        </ScrollArea>
      </div>
      {SCROLL_BARS.map((bar) => (
        <div key={bar} className="w-full">
          <ScrollArea aria-label={`Long names, ${bar} ${id}`} maxHeight={120} bar={bar}>
            <ul className="pr-3">
              {CHAPTERS.map((chapter) => (
                <li key={chapter}>{`${chapter}: ${LONG}`}</li>
              ))}
              <li>{ADDRESS}</li>
            </ul>
          </ScrollArea>
        </div>
      ))}
      <div className="w-full">
        <ScrollArea aria-label={`Sideways ${id}`} orientation="horizontal" bar="always">
          <div className="flex gap-group pb-3 whitespace-nowrap">
            {CHAPTERS.map((chapter) => (
              <Text key={chapter}>{chapter}</Text>
            ))}
          </div>
        </ScrollArea>
      </div>
      <div className="w-full">
        <Card>
          <ScrollArea aria-label={`Both ways in a card ${id}`} orientation="both" maxHeight={120} bar="always">
            <ul className="pr-3 pb-3 whitespace-nowrap">
              {CHAPTERS.map((chapter) => (
                <li key={chapter}>{`${chapter}: ${LONG}`}</li>
              ))}
            </ul>
          </ScrollArea>
        </Card>
      </div>
    </>
  )
}

export function ScrollAreaEdge() {
  return (
    <Edge data-edge-component="scroll-area" title="Scroll area">
      <Areas />
    </Edge>
  )
}

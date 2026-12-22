'use client'

import { Heading } from '@mattymroz/tessera/heading'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import { Text } from '@mattymroz/tessera/text'
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@mattymroz/tessera/toolbar'
import ChevronLeft from 'lucide-react/icons/chevron-left'
import ChevronRight from 'lucide-react/icons/chevron-right'
import { useEffect, useState } from 'react'
import { PAGES, useIssue, type PageKind } from './issue'
import { PicturePlate } from './page-art'

// ── Constants ─────────────────────────────────────────────────────────────────

const SECOND = 1000
const MINUTE = 60
const PLATE = 320

const TEXTS: Readonly<Record<PageKind, readonly string[]>> = {
  cover: ['Winter in the city, issue 14.', 'Six people who work while the rest of the town sleeps, and the places that keep their lights on for them.'],
  contents: ['The night baker, page 4.', 'Tram number nine, page 6.', 'A window on the third floor, page 8.', 'Seven coats, page 10.', 'Where the river freezes, page 11.'],
  letter: [
    'We made this issue in the coldest week of the year.',
    'Nobody asked for it, and everybody we met wanted to talk. That is the whole reason it exists.',
    'Read it with something warm.',
  ],
  story: [
    'At four in the morning the street belongs to Marta and to two pigeons that know her by name.',
    'She opens the shutters by hand, because the motor broke in October and the sound of the chain wakes nobody any more.',
    'The first tray is always rye. It needs the hottest oven, and the oven is hottest when the room is still cold.',
    'By five there is a queue of three: a nurse, a driver of the first tram, and a man who has never told her what he does.',
    'She does not ask. She knows how he likes his bread, which is more than most people know about him.',
  ],
  photo: ['The bakery on Long Street, a quarter past four.', 'Photographed through the window, so the glass is part of the picture.'],
}

// ── Clock ─────────────────────────────────────────────────────────────────────

function OpenTime() {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    const clock = window.setInterval(() => setSeconds((now) => now + 1), SECOND)
    return () => window.clearInterval(clock)
  }, [])
  return (
    <Text variant="description" numeric>
      {`Open for ${Math.floor(seconds / MINUTE)}:${String(seconds % MINUTE).padStart(2, '0')}`}
    </Text>
  )
}

// ── Canvas ────────────────────────────────────────────────────────────────────

function Paper() {
  const { page, number, style } = useIssue()
  return (
    <div data-recipe="surface" data-level="raised" data-surface="" data-inset="card" data-testid="paper" className="mx-auto w-full max-w-120">
      <article className="flex flex-col gap-card" style={{ padding: style.margin }}>
        <Heading level={2} variant="screen-title">
          {page.title}
        </Heading>
        {page.kind !== 'letter' && page.kind !== 'contents' && <PicturePlate height={(PLATE * style.picture) / 100} />}
        <div className="gap-card" style={{ columnCount: page.kind === 'story' ? Number(style.columns) : 1 }}>
          {TEXTS[page.kind].map((text) => (
            <p key={text} className="pb-group">
              {text}
            </p>
          ))}
        </div>
        {style.numbers && (
          <Text as="p" variant="description" numeric>
            {number}
          </Text>
        )}
      </article>
    </div>
  )
}

export function Canvas() {
  const { number, showPage } = useIssue()
  return (
    <div className="flex h-full flex-col">
      <ScrollArea aria-label="Page">
        <div className="p-card">
          <Paper />
        </div>
      </ScrollArea>
      <div className="flex flex-wrap items-center justify-center gap-group p-group">
        <Toolbar aria-label="Pages">
          <ToolbarButton label="Previous page" icon={<ChevronLeft />} disabled={number === 1} onClick={() => showPage(number - 1)} />
          <span className="px-inset">
            <Text numeric>{`${number} of ${PAGES.length}`}</Text>
          </span>
          <ToolbarButton label="Next page" icon={<ChevronRight />} disabled={number === PAGES.length} onClick={() => showPage(number + 1)} />
          <ToolbarSeparator />
          <span className="px-inset">
            <OpenTime />
          </span>
        </Toolbar>
      </div>
    </div>
  )
}

'use client'

import { Bento, BentoItem } from '@mattymroz/tessera/bento'
import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Stat } from '@mattymroz/tessera/stat'
import { useState } from 'react'

const grouped = (value: number) => value.toLocaleString('en')

export function Preview() {
  const [week, setWeek] = useState(true)
  return (
    <div className="flex w-full flex-col items-center gap-card">
      <div className="w-full">
        <Bento columns={3}>
          <BentoItem>
            <Card>
              <Stat label="Pages" value={week ? 1284 : 5120} format={grouped} change={{ way: 'up', text: '12%', tone: 'success' }} note={week ? 'Last week 1,146' : 'Last month 4,571'} />
            </Card>
          </BentoItem>
          <BentoItem>
            <Card>
              <Stat label="Average time" value={week ? 42 : 47} unit="s" change={{ way: 'down', text: '3 s', tone: 'success' }} note="For one page" />
            </Card>
          </BentoItem>
          <BentoItem>
            <Card>
              <Stat label="Mistakes" value={week ? 7 : 31} change={{ way: 'up', text: '2', tone: 'danger' }} note="Found in review" />
            </Card>
          </BentoItem>
        </Bento>
      </div>
      <Button variant="soft" onClick={() => setWeek(!week)}>
        {week ? 'Show the month' : 'Show the week'}
      </Button>
    </div>
  )
}

export function Plain() {
  return <Stat label="Pages today" value={148} change={{ way: 'up', text: '12' }} note="More than yesterday" />
}

export function InCard() {
  return (
    <div className="w-48">
      <Card>
        <Stat label="Pages today" value={148} change={{ way: 'up', text: '12' }} note="More than yesterday" />
      </Card>
    </div>
  )
}

export function Big() {
  return <Stat size="xl" label="Pages today" value={148} change={{ way: 'up', text: '12' }} note="More than yesterday" />
}

export function Row() {
  return (
    <div className="flex w-full justify-between gap-card">
      <Stat size="md" label="Words" value={48210} format={grouped} />
      <Stat size="md" label="Reading time" value={3.5} unit="h" />
      <Stat size="md" label="Readers" value={null} empty="No data yet" />
    </div>
  )
}

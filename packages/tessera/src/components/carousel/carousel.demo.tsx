'use client'

import { Media } from '@mattymroz/tessera/blocks/media'
import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Carousel, type CarouselProps } from '@mattymroz/tessera/carousel'
import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const WIDE = 16 / 9
const NAMES: Pick<CarouselProps, 'previousLabel' | 'nextLabel' | 'placeLabel'> = {
  previousLabel: 'Previous',
  nextLabel: 'Next',
  placeLabel: (place, count) => `${place} of ${count}`,
}
const CHAPTERS = [
  { title: 'Night train', text: 'A ticket for a train that is on no timetable.', sky: '#2b2b33', moon: '#f6f6f8', land: '#5b5b66' },
  { title: 'The first snow', text: 'Two children wait at a small station.', sky: '#d4d4da', moon: '#ffffff', land: '#86868f' },
  { title: 'The road home', text: 'The map ends one village too early.', sky: '#c9ccd6', moon: '#f6f6f8', land: '#6b7078' },
  { title: 'Lights in the harbor', text: 'Somebody signals from the last ship.', sky: '#3a3d47', moon: '#e4e4ea', land: '#1f2026' },
  { title: 'A quiet morning', text: 'Tea, rain and a letter without a name.', sky: '#e7e7ec', moon: '#ffffff', land: '#a9a9b3' },
  { title: 'The clockmaker', text: 'Every clock in his shop is late.', sky: '#bfc3cc', moon: '#f0f0f3', land: '#4c4f58' },
] as const

type Chapter = (typeof CHAPTERS)[number]

function Cover({ sky, moon, land }: Chapter) {
  const shapes = `<path fill='${sky}' d='M0 0h320v180H0z'/><circle cx='232' cy='52' r='20' fill='${moon}'/><path fill='${land}' d='m0 148 88-72 52 44 36-26 144 64v22H0z'/>`
  const picture = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 180' preserveAspectRatio='xMidYMid slice'>${shapes}</svg>`
  return <Media shape="none" ratio={WIDE} photo={<img src={`data:image/svg+xml,${encodeURIComponent(picture)}`} alt="" />} />
}

function draw(chapters: readonly Chapter[]) {
  return chapters.map((chapter) => <Card key={chapter.title} media={<Cover {...chapter} />} title={chapter.title} description={chapter.text} />)
}

export function Preview() {
  return (
    <Carousel {...NAMES} label="New chapters">
      {draw(CHAPTERS)}
    </Carousel>
  )
}

export function Many() {
  return (
    <Carousel {...NAMES} label="The whole volume" defaultValue={4}>
      {Array.from({ length: 24 }, (_, index) => (
        <Card key={index} title={`Chapter ${index + 1}`} description={CHAPTERS[index % CHAPTERS.length]?.text} />
      ))}
    </Carousel>
  )
}

export function Led() {
  const [at, setAt] = useState(0)
  return (
    <Group axis="column">
      <Group>
        <Button variant="soft" onClick={() => setAt(0)}>
          First
        </Button>
        <Button variant="soft" onClick={() => setAt(3)}>
          Fourth
        </Button>
        <Text quiet>In the middle: {CHAPTERS[at]?.title}</Text>
      </Group>
      <Carousel {...NAMES} label="Chapters led by the app" value={at} onValueChange={setAt}>
        {draw(CHAPTERS)}
      </Carousel>
    </Group>
  )
}

export function Extremes() {
  return (
    <Group axis="column" gap="section">
      <Carousel {...NAMES} label="One thing">
        <Card title="Alone" description="No arrows and no dots." />
      </Carousel>
      <Carousel {...NAMES} label="Things of many heights">
        <Card title="Short" />
        <Card title="A title that is long enough to take more than one line in its card" description="Averyveryverylongwordwithoutasinglespaceinsideit and a sentence after it." />
        <Card title="With a button" description="The button is reached with Tab, and the row follows it.">
          <Button variant="soft">Read</Button>
        </Card>
        <Card title="The last one" description="The arrow at this end is off." />
      </Carousel>
    </Group>
  )
}

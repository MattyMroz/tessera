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
const COVERS = [
  { title: 'Night train', sky: '#2b2b33', moon: '#f6f6f8', land: '#5b5b66' },
  { title: 'The first snow', sky: '#d4d4da', moon: '#ffffff', land: '#86868f' },
  { title: 'The road home', sky: '#c9ccd6', moon: '#f6f6f8', land: '#6b7078' },
  { title: 'Lights in the harbor', sky: '#3a3d47', moon: '#e4e4ea', land: '#1f2026' },
  { title: 'A quiet morning', sky: '#e7e7ec', moon: '#ffffff', land: '#a9a9b3' },
  { title: 'The clockmaker', sky: '#bfc3cc', moon: '#f0f0f3', land: '#4c4f58' },
] as const
const VOLUME = Array.from({ length: 4 }, () => COVERS).flat()

function Cover({ title, sky, moon, land }: (typeof COVERS)[number]) {
  const shapes = `<path fill='${sky}' d='M0 0h320v180H0z'/><circle cx='232' cy='52' r='20' fill='${moon}'/><path fill='${land}' d='m0 148 88-72 52 44 36-26 144 64v22H0z'/>`
  const picture = `<svg xmlns='http://www.w3.org/2000/svg' width='320' height='180' viewBox='0 0 320 180' preserveAspectRatio='xMidYMid slice'>${shapes}</svg>`
  return <Media ratio={WIDE} photo={<img src={`data:image/svg+xml,${encodeURIComponent(picture)}`} alt={title} />} />
}

export function Preview() {
  return (
    <Carousel {...NAMES} label="New covers">
      {COVERS.map((cover) => (
        <Cover key={cover.title} {...cover} />
      ))}
    </Carousel>
  )
}

export function Many() {
  return (
    <Carousel {...NAMES} label="The whole volume">
      {VOLUME.map((cover, index) => (
        <Cover key={index} {...cover} />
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
        <Text quiet>In the middle: {COVERS[at]?.title}</Text>
      </Group>
      <Carousel {...NAMES} label="Covers led by the app" value={at} onValueChange={setAt}>
        {COVERS.map((cover) => (
          <Cover key={cover.title} {...cover} />
        ))}
      </Carousel>
    </Group>
  )
}

export function Extremes() {
  return (
    <Group axis="column" gap="section">
      <Carousel {...NAMES} label="One thing">
        <Cover {...COVERS[0]} />
      </Carousel>
      <Carousel {...NAMES} label="Things of many heights">
        <Cover {...COVERS[1]} />
        <Card title="With a button" description="Tab comes to the button, and the row follows it." actions={<Button variant="soft">Read</Button>} />
        <Card title="A title that is long enough to take more than one line in its card" description="Averyveryverylongwordwithoutasinglespaceinsideit and a sentence after it." />
      </Carousel>
    </Group>
  )
}

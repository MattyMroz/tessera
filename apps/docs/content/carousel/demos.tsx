'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Carousel } from '@mattymroz/tessera/carousel'
import { Heading } from '@mattymroz/tessera/heading'
import { NavigationMenu, NavigationMenuGroup, NavigationMenuItem, NavigationMenuLink } from '@mattymroz/tessera/navigation-menu'
import { Picture } from '@mattymroz/tessera/picture'
import { Rating } from '@mattymroz/tessera/rating'
import { Stepper } from '@mattymroz/tessera/stepper'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const HERE = '#stories'
const of = (at: number, count: number) => `${at} of ${count}`

function drawing(shapes: string) {
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 448' preserveAspectRatio='xMidYMid slice'>${shapes}</svg>`)}`
}

const STORIES = [
  {
    name: 'Harbour at night',
    about: '24 pages',
    rating: 4.8,
    src: drawing(
      "<path fill='#141417' d='M0 0h320v448H0z'/><circle cx='214' cy='150' r='44' fill='#f8f8fa'/><path fill='#3c3c43' d='M0 270h320v178H0z'/><path fill='#64646d' d='M184 270h60l-30 140z'/><path fill='#b9b9c1' d='M40 252h88l-14 28H54zM80 182h5v66h-5zM90 190l36 52H90z'/>",
    ),
  },
  {
    name: 'No sender',
    about: '21 pages',
    rating: 4.3,
    src: drawing(
      "<path fill='#dcdce1' d='M0 0h320v448H0z'/><path fill='#b9b9c1' d='M54 166h232v156H54z'/><path fill='#f8f8fa' d='M44 154h232v156H44z'/><path fill='none' stroke='#3c3c43' stroke-width='6' stroke-linejoin='round' stroke-linecap='round' d='m47 157 113 88 113-88M47 307l82-86m144 86-82-86'/>",
    ),
  },
  {
    name: 'The keeper',
    about: '28 pages',
    rating: 4.6,
    src: drawing(
      "<path fill='#64646d' d='M0 0h320v448H0z'/><path fill='#86868f' d='M150 148 320 78v132zM150 148 0 96v96z'/><path fill='#f8f8fa' d='M128 176h44l16 190h-76z'/><path fill='#3c3c43' d='M125 204h50l4 42h-58zM118 288h64l4 42h-72zM124 128h52v48h-52zM130 118h40l-20-30z'/><path fill='#f8f8fa' d='M136 138h28v26h-28z'/><path fill='#141417' d='M0 364c60-20 120-8 160-8s110-14 160 10v82H0z'/>",
    ),
  },
  {
    name: 'Low tide',
    about: '19 pages',
    rating: 3.9,
    src: drawing(
      "<path fill='#f0f0f3' d='M0 0h320v448H0z'/><circle cx='92' cy='138' r='32' fill='#b9b9c1'/><path fill='#dcdce1' d='M0 220h320v228H0z'/><path fill='#b9b9c1' d='M0 276c80-28 140 20 200 4s90-16 120-8v176H0z'/><path fill='#86868f' d='M0 338c90-30 170 16 320-20v130H0z'/><path fill='#3c3c43' d='m190 238 70-12-12 30h-48zM222 162h5v68h-5zM231 170l28 46h-28z'/>",
    ),
  },
  {
    name: 'Storm',
    about: '26 pages',
    rating: 4.7,
    src: drawing(
      "<path fill='#3c3c43' d='M0 0h320v448H0z'/><path fill='#64646d' d='M0 0h320v110c-40 32-80 8-120 28s-120 8-200-14z'/><path stroke='#86868f' stroke-width='4' stroke-linecap='round' d='m44 172-14 44m64-54-14 44m172-46-14 44m60-30-14 44M74 248l-14 44m68-32-14 44m128-50-14 44'/><path fill='#f8f8fa' d='m178 116-38 84h32l-20 66 62-92h-34l24-58z'/><path fill='#141417' d='M0 348c40-18 80 12 120 0s80-12 120 0 60 6 80-4v104H0z'/>",
    ),
  },
  {
    name: 'The last ferry',
    about: '22 pages',
    rating: 4.1,
    src: drawing(
      "<path fill='#dcdce1' d='M0 0h320v448H0z'/><path fill='#b9b9c1' d='M202 146c-6-26 24-22 12-48s22-26 28-8-16 12-8 30-22 12-18 26z'/><path fill='#f8f8fa' d='M76 224h168l14 34H62zM104 190h112v34H104z'/><path fill='#3c3c43' d='M36 258h248l-30 60H66zM188 146h24v44h-24z'/><path fill='#86868f' d='M118 200h14v14h-14zm26 0h14v14h-14zm26 0h14v14h-14zm26 0h12v14h-12z'/><path fill='#64646d' d='M0 306c40-12 80 12 120 0s80-12 120 0 60 8 80-2v144H0z'/>",
    ),
  },
] as const

const PAGES = Array.from({ length: 18 }, (_, index) => ({ ...(STORIES[index % STORIES.length] ?? STORIES[0]), page: index + 1 }))

export function Preview() {
  return (
    <Carousel title={<Heading level={2}>New this week</Heading>} aria-label="New this week" previousLabel="Previous stories" nextLabel="Next stories" placeLabel={of}>
      {STORIES.map(({ name, about, rating, src }) => (
        <div key={name} className="flex w-44 flex-col gap-group">
          <Picture src={src} alt="" ratio="page" />
          <div className="flex flex-col gap-inset">
            <Text variant="label">{name}</Text>
            <Text variant="description">{about}</Text>
            <Rating readOnly size="xs" value={rating} valueLabel={(value, count) => `${value} of ${count} stars`} />
          </div>
        </div>
      ))}
    </Carousel>
  )
}

export function Row() {
  return (
    <Carousel title={<Text variant="label">Stories</Text>} aria-label="Stories" previousLabel="Previous stories" nextLabel="Next stories" placeLabel={of}>
      {STORIES.map(({ name, src }) => (
        <div key={name} className="flex w-28 flex-col gap-inset">
          <Picture src={src} alt="" ratio="page" />
          <Text variant="label">{name}</Text>
        </div>
      ))}
    </Carousel>
  )
}

export function Focus() {
  return (
    <Carousel variant="focus" aria-label="Stories" previousLabel="Previous story" nextLabel="Next story" placeLabel={of} defaultValue={2}>
      {STORIES.map(({ name, src }) => (
        <Picture key={name} src={src} alt={name} ratio="photo" />
      ))}
    </Carousel>
  )
}

export function Gallery() {
  const thumbs = STORIES.map(({ name, src }) => <Picture key={name} src={src} alt="" ratio="square" />)
  return (
    <Carousel variant="single" thumbs={thumbs} aria-label="Stories" previousLabel="Previous story" nextLabel="Next story" placeLabel={of}>
      {STORIES.map(({ name, src }) => (
        <Picture key={name} src={src} alt={name} ratio="photo" />
      ))}
    </Carousel>
  )
}

export function Pages() {
  const thumbs = PAGES.map(({ page, src }) => <Picture key={page} src={src} alt="" ratio="page" />)
  return (
    <div className="w-80 max-w-full">
      <Carousel variant="single" thumbs={thumbs} aria-label="Pages of the chapter" previousLabel="Previous page" nextLabel="Next page" placeLabel={(at, count) => `Page ${at} of ${count}`}>
        {PAGES.map(({ page, src }) => (
          <Picture key={page} src={src} alt={`Page ${page}`} ratio="page" />
        ))}
      </Carousel>
    </div>
  )
}

export function Many() {
  return (
    <div className="w-96 max-w-full">
      <Carousel variant="focus" aria-label="Every drawing" previousLabel="Previous drawing" nextLabel="Next drawing" placeLabel={of}>
        {PAGES.map(({ page, src }) => (
          <Picture key={page} src={src} alt={`Drawing ${page}`} ratio="wide" />
        ))}
      </Carousel>
    </div>
  )
}

export function Site() {
  return (
    <div className="flex w-full flex-col gap-card">
      <NavigationMenu aria-label="Harbour" menuLabel="Menu" closeLabel="Close the menu" actions={<Button variant="solid">Start free</Button>}>
        <NavigationMenuItem label="Stories" current>
          <NavigationMenuGroup aria-label="Stories">
            <NavigationMenuLink href={HERE} title="New this week" current />
            <NavigationMenuLink href={HERE} title="Most read" />
            <NavigationMenuLink href={HERE} title="Finished" />
          </NavigationMenuGroup>
        </NavigationMenuItem>
        <NavigationMenuItem label="About us" href={HERE} />
      </NavigationMenu>
      <Carousel title={<Heading level={3}>Keep reading</Heading>} aria-label="Keep reading" previousLabel="Previous chapters" nextLabel="Next chapters" placeLabel={of}>
        {STORIES.map(({ name, about, src }) => (
          <div key={name} className="flex w-60">
            <Card href={HERE}>
              <Picture edge src={src} alt="" ratio="wide" />
              <CardHeader level={4} title={name} description={about} />
            </Card>
          </div>
        ))}
      </Carousel>
    </div>
  )
}

const LESSONS = [
  { label: 'Drop a page', about: 'A scan or a photo, as it is. The app finds the bubbles.', picture: 3 },
  { label: 'Clean it', about: 'The old text goes, the drawing stays.', picture: 2 },
  { label: 'Set the text', about: 'Type it into the bubble. It finds its own size.', picture: 1 },
] as const

export function FirstSteps() {
  const [at, setAt] = useState(0)
  return (
    <div className="w-88 max-w-full">
      <Card>
        <Stepper
          variant="bars"
          aria-label="First steps"
          steps={LESSONS.map(({ label }) => ({ label }))}
          value={at}
          reached={LESSONS.length}
          onValueChange={setAt}
          stateLabels={{ done: 'Seen', current: 'Open', error: 'Failed', upcoming: 'Not seen' }}
          countLabel={of}
        />
        <Carousel variant="single" indicator="none" value={at} onValueChange={setAt} aria-label="First steps" previousLabel="Previous step" nextLabel="Next step" placeLabel={of}>
          {LESSONS.map(({ label, about, picture }) => (
            <div key={label} className="flex flex-col gap-group">
              <Picture src={STORIES[picture].src} alt="" ratio="wide" />
              <Text as="p" variant="description">
                {about}
              </Text>
            </div>
          ))}
        </Carousel>
      </Card>
    </div>
  )
}

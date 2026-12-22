'use client'

import { Avatar } from '@mattymroz/tessera/avatar'
import { Badge } from '@mattymroz/tessera/badge'
import { Link } from '@mattymroz/tessera/link'
import { PreviewCard, PreviewCardGroup, PreviewCardHeader, PreviewCardMedia } from '@mattymroz/tessera/preview-card'
import { Text } from '@mattymroz/tessera/text'

const ADA =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath fill='%23d4d4da' d='M0 0h40v40H0z'/%3E%3Cpath fill='%23232327' d='M9 20c0-18 22-18 22 0v14H9z'/%3E%3Cpath fill='%2386868f' d='M4 40c0-16 32-16 32 0z'/%3E%3Cpath fill='%23f6f6f8' d='M13 18c0-9 14-9 14 0s-4 11-7 11-7-2-7-11z'/%3E%3Cpath fill='%23232327' d='M12 18c0-11 16-11 16 0-4 0-7-2-9-5-1 3-3 5-7 5z'/%3E%3C/svg%3E"

const ALAN =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath fill='%23a6a6af' d='M0 0h40v40H0z'/%3E%3Cpath fill='%233c3c43' d='M4 40c0-16 32-16 32 0z'/%3E%3Cpath fill='%23ececf0' d='M13 18c0-9 14-9 14 0s-3 12-7 12-7-3-7-12z'/%3E%3Cpath fill='%23131316' d='M12 18c-1-13 17-13 16 0l-2-5c-4 0-8 0-12-1z'/%3E%3C/svg%3E"

const SNOW =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 126' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%23d4d4da' d='M0 0h240v126H0z'/%3E%3Ccircle cx='178' cy='34' r='15' fill='%23f6f6f8'/%3E%3Cpath fill='%2386868f' d='m0 98 66-64 38 38 26-22 110 76H0z'/%3E%3Cpath fill='%23f6f6f8' d='m66 34 21 21-11 5-10-7-13 9-7-8z'/%3E%3Cpath fill='%23232327' d='M0 112c60-24 150-20 240-4v18H0z'/%3E%3C/svg%3E"

const LETTER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 126' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%23232327' d='M0 0h240v126H0z'/%3E%3Cpath fill='%23f6f6f8' d='M70 34h100v64H70z'/%3E%3Cpath fill='%23d4d4da' d='M70 98V34l50 38 50-38v64l-36-30-14 11-14-11z'/%3E%3Ccircle cx='120' cy='76' r='7' fill='%2386868f'/%3E%3C/svg%3E"

const ROAD =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 126' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%23a6a6af' d='M0 0h240v126H0z'/%3E%3Cpath fill='%23ececf0' d='M0 62h240v64H0z'/%3E%3Cpath fill='%233c3c43' d='M112 62h16l46 64H66z'/%3E%3Cpath fill='%23f6f6f8' d='M119 70h2l1 10h-4zm-2 18h6l2 14h-10zm-4 22h14l2 16h-18z'/%3E%3C/svg%3E"

const PEOPLE = [
  { id: 'ada', name: 'Ada Lovelace', role: 'Translator, Japanese to Polish', src: ADA, about: 'Works on the first draft and answers every question about a name.', pages: 128, chapters: 9 },
  { id: 'alan', name: 'Alan Turing', role: 'Letterer', src: ALAN, about: 'Fits the text to the bubble and redraws what lies under it.', pages: 74, chapters: 5 },
]

const CHAPTERS = [
  { id: 'snow', title: 'The first snow', src: SNOW, text: 'Two children wait for a train that does not come.', state: 'Published' },
  { id: 'letter', title: 'A letter from the north', src: LETTER, text: 'The seal is broken, and the letter is older than the post office that stamped it. Nobody in the village admits to have sent it.', state: 'In review' },
  { id: 'road', title: 'The road home', src: ROAD, text: 'Three days on foot.', state: 'Draft' },
]

function Person({ name, role, src, about, pages, chapters }: (typeof PEOPLE)[number]) {
  return (
    <>
      <PreviewCardHeader avatar={<Avatar size="xl" alt="" src={src} />} title={name} description={role} />
      <Text as="p">{about}</Text>
      <Text as="p" variant="description" numeric>
        {pages} pages in {chapters} chapters
      </Text>
    </>
  )
}

export function Preview() {
  return (
    <PreviewCardGroup>
      <div className="w-80 max-w-full">
        <Text as="p" variant="lead">
          Chapter 12 is translated by{' '}
          <PreviewCard content={<Person {...PEOPLE[0]!} />}>
            <Link href="#ada">Ada Lovelace</Link>
          </PreviewCard>{' '}
          and lettered by{' '}
          <PreviewCard content={<Person {...PEOPLE[1]!} />}>
            <Link href="#alan">Alan Turing</Link>
          </PreviewCard>
          . It picks up where{' '}
          <PreviewCard
            content={
              <>
                <PreviewCardMedia src={SNOW} />
                <PreviewCardHeader title="The first snow" description="Two children wait for a train that does not come." />
              </>
            }
          >
            <Link href="#snow">The first snow</Link>
          </PreviewCard>{' '}
          ended.
        </Text>
      </div>
    </PreviewCardGroup>
  )
}

export function Arrow() {
  return (
    <PreviewCard
      content={
        <>
          <PreviewCardHeader avatar={<Avatar size="xl" alt="" src={ADA} />} title="Ada Lovelace" description="Translator, Japanese to Polish" />
          <Text as="p">Works on the first draft and answers every question about a name.</Text>
        </>
      }
    >
      <Link href="#ada">Ada Lovelace</Link>
    </PreviewCard>
  )
}

export function Picture() {
  return (
    <PreviewCard
      content={
        <>
          <PreviewCardMedia src={SNOW} />
          <PreviewCardHeader title="The first snow" description="Two children wait for a train that does not come." />
        </>
      }
    >
      <Link href="#snow">The first snow</Link>
    </PreviewCard>
  )
}

export function Plain() {
  return (
    <PreviewCard
      arrow={false}
      content={
        <>
          <PreviewCardHeader avatar={<Avatar size="xl" alt="" src={ALAN} />} title="Alan Turing" description="Letterer" />
          <Text as="p">Fits the text to the bubble and redraws what lies under it.</Text>
        </>
      }
    >
      <Link href="#alan">Alan Turing</Link>
    </PreviewCard>
  )
}

export function Travels() {
  return (
    <PreviewCardGroup side="right">
      <ul className="flex flex-col gap-group">
        {CHAPTERS.map(({ id, title, src, text, state }) => (
          <li key={id}>
            <PreviewCard
              content={
                <>
                  <PreviewCardMedia src={src} />
                  <PreviewCardHeader title={title} description={text} />
                  <div className="flex">
                    <Badge>{state}</Badge>
                  </div>
                </>
              }
            >
              <Link href={`#${id}`} variant="quiet">
                {title}
              </Link>
            </PreviewCard>
          </li>
        ))}
      </ul>
    </PreviewCardGroup>
  )
}

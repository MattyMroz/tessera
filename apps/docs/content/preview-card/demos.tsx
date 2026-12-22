'use client'

import { Avatar } from '@mattymroz/tessera/avatar'
import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { ButtonGroup } from '@mattymroz/tessera/button-group'
import { Link } from '@mattymroz/tessera/link'
import { PreviewCard, PreviewCardGroup, PreviewCardHeader, PreviewCardMedia } from '@mattymroz/tessera/preview-card'
import { Text } from '@mattymroz/tessera/text'
import BookOpen from 'lucide-react/icons/book-open'

const ADA =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath fill='%23d4d4da' d='M0 0h40v40H0z'/%3E%3Cpath fill='%23232327' d='M9 20c0-18 22-18 22 0v14H9z'/%3E%3Cpath fill='%2386868f' d='M4 40c0-16 32-16 32 0z'/%3E%3Cpath fill='%23f6f6f8' d='M13 18c0-9 14-9 14 0s-4 11-7 11-7-2-7-11z'/%3E%3Cpath fill='%23232327' d='M12 18c0-11 16-11 16 0-4 0-7-2-9-5-1 3-3 5-7 5z'/%3E%3C/svg%3E"

const ALAN =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath fill='%23a6a6af' d='M0 0h40v40H0z'/%3E%3Cpath fill='%233c3c43' d='M4 40c0-16 32-16 32 0z'/%3E%3Cpath fill='%23ececf0' d='M13 18c0-9 14-9 14 0s-3 12-7 12-7-3-7-12z'/%3E%3Cpath fill='%23131316' d='M12 18c-1-13 17-13 16 0l-2-5c-4 0-8 0-12-1z'/%3E%3C/svg%3E"

const SNOW =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 126' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%23d4d4da' d='M0 0h240v102H0z'/%3E%3Ccircle cx='178' cy='34' r='15' fill='%23f6f6f8'/%3E%3Cpath fill='%2386868f' d='m0 98 66-64 38 38 26-22 75 52H0z'/%3E%3Cpath fill='%23f6f6f8' d='m66 34 21 21-11 5-10-7-13 9-7-8z'/%3E%3Cpath fill='%23232327' d='M0 98c60-20 150-18 240-4v32H0z'/%3E%3C/svg%3E"

const LETTER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 126' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%23232327' d='M0 0h240v126H0z'/%3E%3Cpath fill='%23f6f6f8' d='M70 31h100v64H70z'/%3E%3Cpath fill='%23d4d4da' d='M70 95V31l50 38 50-38v64l-36-30-14 11-14-11z'/%3E%3Ccircle cx='120' cy='73' r='7' fill='%2386868f'/%3E%3C/svg%3E"

const ROAD =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 126' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%23a6a6af' d='M0 0h240v64H0z'/%3E%3Cpath fill='%23ececf0' d='M0 62h240v64H0z'/%3E%3Cpath fill='%233c3c43' d='M112 62h16l46 64H66z'/%3E%3Cpath fill='%23f6f6f8' d='M119 70h2l1 10h-4zm-2 18h6l2 14h-10zm-4 22h14l2 16h-18z'/%3E%3C/svg%3E"

const PAGES = [
  { page: 1, src: SNOW, title: 'The first snow', state: 'Published' },
  { page: 2, src: LETTER, title: 'A letter from the north, with a seal that somebody has already broken', state: 'In review' },
  { page: 3, src: ROAD, title: 'The road home', state: 'Draft' },
  { page: 4, src: SNOW, title: 'Nobody at the station', state: 'Draft' },
]

export function Preview() {
  return (
    <PreviewCardGroup>
      <div className="w-80 max-w-full">
        <Text as="p" variant="lead">
          Chapter 12 is translated by{' '}
          <PreviewCard
            content={
              <>
                <PreviewCardHeader avatar={<Avatar size="xl" alt="" src={ADA} />} title="Ada Lovelace" description="Translator, Japanese to Polish" />
                <Text as="p">Works on the first draft and answers every question about a name.</Text>
                <Text as="p" variant="description" numeric>
                  128 pages in 9 chapters
                </Text>
              </>
            }
          >
            <Link href="#ada">Ada Lovelace</Link>
          </PreviewCard>{' '}
          and lettered by{' '}
          <PreviewCard
            content={
              <>
                <PreviewCardHeader avatar={<Avatar size="xl" alt="" src={ALAN} />} title="Alan Turing" description="Letterer" />
                <Text as="p">Fits the text to the bubble.</Text>
              </>
            }
          >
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

export function Pages() {
  return (
    <PreviewCardGroup>
      <ButtonGroup aria-label="Pages">
        {PAGES.map(({ page, src, title, state }) => (
          <PreviewCard
            key={page}
            content={
              <>
                <PreviewCardMedia src={src} />
                <PreviewCardHeader title={title} description={state} />
              </>
            }
          >
            <Button variant="soft">{page}</Button>
          </PreviewCard>
        ))}
      </ButtonGroup>
    </PreviewCardGroup>
  )
}

export function Address() {
  return (
    <PreviewCard
      side="right"
      content={
        <>
          <PreviewCardHeader title="How to letter a bubble" description="mangashift.com/guides/lettering/bubbles" />
          <Text as="p">Where the line breaks, how much air the text needs, and what to do with a bubble that is too small.</Text>
          <div className="flex gap-inset">
            <Badge size="sm">Guide</Badge>
            <Badge size="sm">6 minutes</Badge>
          </div>
        </>
      }
    >
      <Button variant="outline" icon={<BookOpen />}>
        Read the guide
      </Button>
    </PreviewCard>
  )
}

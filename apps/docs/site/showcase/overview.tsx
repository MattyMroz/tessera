'use client'

import { Banner } from '@mattymroz/tessera/banner'
import { Bento, BentoItem } from '@mattymroz/tessera/bento'
import { Button } from '@mattymroz/tessera/button'
import { Calendar } from '@mattymroz/tessera/calendar'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { ChoiceCard, ChoiceCardGroup } from '@mattymroz/tessera/choice-card'
import { Counter } from '@mattymroz/tessera/counter'
import { DescriptionItem, DescriptionList } from '@mattymroz/tessera/description-list'
import { ExpandableText } from '@mattymroz/tessera/expandable-text'
import { Heading } from '@mattymroz/tessera/heading'
import { ImageCompare } from '@mattymroz/tessera/image-compare'
import { Item, ItemList } from '@mattymroz/tessera/item'
import { Meter } from '@mattymroz/tessera/meter'
import { Picture } from '@mattymroz/tessera/picture'
import { Rating } from '@mattymroz/tessera/rating'
import { Stat } from '@mattymroz/tessera/stat'
import { StatusDot } from '@mattymroz/tessera/status-dot'
import { Text } from '@mattymroz/tessera/text'
import Heart from 'lucide-react/icons/heart'
import Megaphone from 'lucide-react/icons/megaphone'
import { useState } from 'react'

// ── Samples ───────────────────────────────────────────────────────────────────

const LAKE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 320' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%23dcdce1' d='M0 0h480v320H0z'/%3E%3Ccircle cx='332' cy='84' r='30' fill='%23f8f8fa'/%3E%3Cpath fill='%23b9b9c1' d='m0 206 92-88 58 52 74-94 92 104 62-46 102 72v114H0z'/%3E%3Cpath fill='%23f8f8fa' d='m224 76 34 38-18 8-14-10-20 14-12-14z'/%3E%3Cpath fill='%2386868f' d='m0 226 70-40 96 40 88-52 86 52 72-30 68 30v94H0z'/%3E%3Cpath fill='%233c3c43' d='M0 226h480v94H0z'/%3E%3C/svg%3E"
const drawPage = (first: string, second: string): string =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 230' font-family='sans-serif'%3E%3Cpath fill='%23d4d4da' d='M0 0h480v230H0z'/%3E%3Cpath fill='%2386868f' d='m0 190 120-104 80 62 80-54 200 100v36H0z'/%3E%3Cellipse cx='160' cy='72' rx='116' ry='46' fill='%23fff' stroke='%23141417' stroke-width='3'/%3E%3Ctext x='160' y='68' text-anchor='middle' font-size='20' font-weight='700' fill='%23141417'%3E${first}%3C/text%3E%3Ctext x='160' y='92' text-anchor='middle' font-size='20' font-weight='700' fill='%23141417'%3E${second}%3C/text%3E%3C/svg%3E`
const PAGES = {
  before: { src: drawPage('Gdzie jest', 'list%3F'), alt: 'The page in Polish: Gdzie jest list?', label: 'Polish' },
  after: { src: drawPage('Where is', 'the letter%3F'), alt: 'The page in English: Where is the letter?', label: 'English' },
}
const STORY =
  'At four in the morning the street belongs to Marta and to two pigeons that know her by name. She opens the shutters by hand, because the motor broke in October and the sound of the chain wakes nobody any more. The first tray is always rye. It needs the hottest oven, and the oven is hottest when the room is still cold.'

const CALENDAR = { previous: 'Previous month', next: 'Next month', choose: 'choose a month' }
const RELEASES = [
  { title: 'Chapter 12, Winter', description: 'Ready to read', day: 'Today' },
  { title: 'Chapter 13, The letter', description: 'Waits for a voice', day: 'Friday' },
  { title: 'Chapter 14', description: 'In translation', day: '5 January' },
]
const grouped = (value: number): string => value.toLocaleString('en')
const stars = (value: number, count: number): string => `${value} of ${count}`

// ── Overview ──────────────────────────────────────────────────────────────────

export function Overview() {
  const [news, setNews] = useState(true)
  const [likes, setLikes] = useState(1279)
  return (
    <div className="flex flex-col gap-group">
      {news && (
        <Banner aria-label="News" icon={<Megaphone />} dismissLabel="Close the news" onDismiss={() => setNews(false)}>
          Voices are here: every chapter can be listened to.
        </Banner>
      )}
      <Bento>
        <BentoItem>
          <Card>
            <Stat label="Pages this week" value={1284} format={grouped} change={{ way: 'up', text: '12%', tone: 'success' }} note="Last week 1,146" />
          </Card>
        </BentoItem>
        <BentoItem>
          <Card>
            <Stat label="Time for one page" value={42} unit="s" change={{ way: 'down', text: '3 s', tone: 'success' }} note="Counted from 38 pages" />
          </Card>
        </BentoItem>
        <BentoItem wide tall>
          <Card>
            <CardHeader level={3} title="Page 7" description="Drag the edge to compare the two languages" />
            <ImageCompare aria-label="Page 7, Polish and English" defaultShare={34} {...PAGES} />
          </Card>
        </BentoItem>
        <BentoItem>
          <Card>
            <Meter label="Storage" value={9.6} max={15} format={(value) => `${value} GB`} />
            <Text variant="description">Enough for about 60 chapters</Text>
          </Card>
        </BentoItem>
        <BentoItem>
          <Card>
            <Heading level={3}>How was the voice?</Heading>
            <Rating aria-label="Voice of chapter 12" valueLabel={stars} defaultValue={4} clearable />
          </Card>
        </BentoItem>
        <BentoItem wide>
          <Card>
            <CardHeader level={3} title="The night baker" />
            <ExpandableText lines={2} moreLabel="Read on" lessLabel="Show less">
              {STORY}
            </ExpandableText>
          </Card>
        </BentoItem>
        <BentoItem wide>
          <Card>
            <CardHeader level={3} title="How do you read?" />
            <ChoiceCardGroup aria-label="How do you read?" columns={3} defaultValue="strip">
              <ChoiceCard value="page" title="Page" description="As in the book" />
              <ChoiceCard value="strip" title="Strip" description="One long way down" />
              <ChoiceCard value="voice" title="Voice" description="Listen on the way" />
            </ChoiceCardGroup>
          </Card>
        </BentoItem>
        <BentoItem tall>
          <Card>
            <Picture edge src={LAKE} alt="A lake under snowy mountains" ratio="photo" />
            <CardHeader level={3} title="The lake" description="Three days on foot, two huts" />
            <div className="mt-auto">
              <Button variant="soft" icon={<Heart />} onClick={() => setLikes(likes + 1)}>
                <Counter value={likes} format={grouped} />
              </Button>
            </div>
          </Card>
        </BentoItem>
        <BentoItem tall>
          <Card>
            <CardHeader level={3} title="Chapter 12" />
            <DescriptionList>
              <DescriptionItem label="Pages">38</DescriptionItem>
              <DescriptionItem label="Translator">Ada Lovelace</DescriptionItem>
              <DescriptionItem label="State">
                <StatusDot variant="live">Cleaning</StatusDot>
              </DescriptionItem>
              <DescriptionItem label="Archive">
                <StatusDot variant="ring">Not saved yet</StatusDot>
              </DescriptionItem>
              <DescriptionItem label="Changed">Yesterday, 14:20</DescriptionItem>
            </DescriptionList>
            <div className="mt-auto">
              <Button variant="solid">Open the chapter</Button>
            </div>
          </Card>
        </BentoItem>
        <BentoItem wide tall>
          <Card>
            <CardHeader level={3} title="What goes out, and when" />
            <div className="flex flex-wrap items-start gap-card">
              <Calendar locale="en-US" labels={CALENDAR} today="2026-12-22" defaultValue="2026-12-25" />
              <div className="min-w-60 flex-1">
                <ItemList aria-label="Releases">
                  {RELEASES.map(({ title, description, day }) => (
                    <Item key={title} title={title} description={description} trail={day} />
                  ))}
                </ItemList>
              </div>
            </div>
          </Card>
        </BentoItem>
      </Bento>
    </div>
  )
}

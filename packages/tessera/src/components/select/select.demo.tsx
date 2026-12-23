'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { Select } from '@mattymroz/tessera/select'
import Columns2 from 'lucide-react/icons/columns-2'
import RectangleVertical from 'lucide-react/icons/rectangle-vertical'
import ScrollText from 'lucide-react/icons/scroll-text'

const LANGUAGES = [
  { id: 'en', title: 'English' },
  { id: 'ja', title: 'Japanese' },
  { id: 'ko', title: 'Korean' },
  { id: 'pl', title: 'Polish' },
  { id: 'es', title: 'Spanish', end: 'Beta' },
]

const VIEWS = [
  { id: 'one', title: 'One page', icon: <RectangleVertical />, description: 'Like a book in your hand' },
  { id: 'two', title: 'Two pages', icon: <Columns2 />, description: 'Like a book on a table' },
  { id: 'scroll', title: 'Long strip', icon: <ScrollText />, description: 'Like a web comic' },
]

const FONTS = [
  { title: 'Speech', items: [{ id: 'anime', title: 'Anime Ace' }, { id: 'comic', title: 'Comic Neue' }] },
  { title: 'Shouting', items: [{ id: 'bangers', title: 'Bangers' }, { id: 'impact', title: 'Impact', disabled: true }] },
]

const CITIES = Array.from({ length: 80 }, (_, index) => ({ id: `city-${index + 1}`, title: `City ${index + 1}` }))

export function Preview() {
  return (
    <Card title="Reading" actions={<Button>Save</Button>}>
      <Field label="Language">
        <Select items={LANGUAGES} placeholder="Choose a language" defaultValue="pl" />
      </Field>
      <Field label="Pages" hint="You can change it while you read">
        <Select items={VIEWS} placeholder="Choose a view" defaultValue="one" />
      </Field>
      <Field label="Font">
        <Select items={FONTS} placeholder="Choose a font" />
      </Field>
    </Card>
  )
}

export function InRow() {
  return <Select label="Language" items={LANGUAGES} placeholder="Choose a language" defaultValue="pl" />
}

export function Long() {
  return <Select label="City" items={CITIES} placeholder="Choose a city" defaultValue="city-60" />
}

export function Extremes() {
  return (
    <Group axis="column">
      <Select label="Off" items={LANGUAGES} placeholder="Choose a language" disabled />
      <Select
        label="Long"
        items={[{ id: 'long', title: 'A value that is far too long for the field it stands in, so it ends with three dots' }]}
        placeholder="Choose"
        defaultValue="long"
      />
      <Select label="Nothing" items={[]} placeholder="Choose a character" empty="Nobody has a name in this chapter yet" />
      <Select label="Open" items={VIEWS} placeholder="Choose a view" defaultValue="two" defaultOpen />
    </Group>
  )
}

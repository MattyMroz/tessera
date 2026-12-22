'use client'

import { Button } from '@mattymroz/tessera/button'
import { Checkbox, CheckboxGroup } from '@mattymroz/tessera/checkbox'
import { Command } from '@mattymroz/tessera/command'
import { Field, FieldDescription, FieldLabel } from '@mattymroz/tessera/field'
import { Input } from '@mattymroz/tessera/input'
import { Link } from '@mattymroz/tessera/link'
import { PreviewCard, PreviewCardHeader } from '@mattymroz/tessera/preview-card'
import { Radio, RadioGroup } from '@mattymroz/tessera/radio'
import { Select, SelectContent, SelectItem, SelectTrigger } from '@mattymroz/tessera/select'
import {
  Sheet,
  SheetActions,
  SheetBody,
  SheetClose,
  SheetDescription,
  SheetDismiss,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@mattymroz/tessera/sheet'
import { Slider } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { TagField } from '@mattymroz/tessera/tag-field'
import { Text } from '@mattymroz/tessera/text'
import { Textarea } from '@mattymroz/tessera/textarea'
import { Tree } from '@mattymroz/tessera/tree'
import { useState } from 'react'

const LANGUAGES = { en: 'English', ja: 'Japanese', ko: 'Korean', pl: 'Polish' }
const STAGES = ['Cleaned', 'Translated', 'Lettered', 'Checked', 'Published']
const CHAPTERS = [
  { id: '1', label: 'The first snow', pages: 24, note: 'Ready to publish. Ada read the last two pages again and changed nothing.' },
  { id: '2', label: 'A letter from the north', pages: 31, note: 'Page 14 still waits for a cleaner scan. The rest is done.' },
  { id: '3', label: 'The road home', pages: 19, note: 'The names of the villages differ from the first chapter. Pick one spelling.' },
  { id: '4', label: 'Nobody at the station', pages: 27, note: 'Translated, not lettered yet.' },
]
const SPEAKERS = Array.from({ length: 32 }, (_, index) => `Speaker ${index + 1}`)
const PLACES = Array.from({ length: 48 }, (_, index) => {
  const name = CHAPTERS[index % CHAPTERS.length]?.label ?? ''
  return { id: `${index + 1}`, label: `Chapter ${index + 1}`, hint: name, words: name }
})
const percent = (value: number) => `${value}%`

export function Preview() {
  return (
    <Sheet>
      <SheetTrigger variant="raised">Project settings</SheetTrigger>
      <SheetPopup>
        <SheetTitle>Project settings</SheetTitle>
        <SheetDescription>They apply to every chapter you add from now on.</SheetDescription>
        <SheetBody aria-label="Settings">
          <div className="@container flex flex-col gap-card">
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input defaultValue="Winter" />
            </Field>
            <Field>
              <FieldLabel>Labels</FieldLabel>
              <TagField placeholder="Add" removeLabel={(tag) => `Remove ${tag}`} changeLabel={(tags, news) => `${tags}: ${news}`} defaultValue={['drama', 'snow']} />
            </Field>
            <Field>
              <FieldLabel>Translate to</FieldLabel>
              <Select defaultValue="pl">
                <SelectTrigger variant="soft" placeholder="Pick a language" labels={LANGUAGES} />
                <SelectContent>
                  {Object.entries(LANGUAGES).map(([value, name]) => (
                    <SelectItem key={value} value={value}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel>Notes for the team</FieldLabel>
              <FieldDescription>Everyone reads them before the first page.</FieldDescription>
              <Textarea defaultValue="Keep the names as they are. Sounds stay in Japanese, with a small note under them." />
            </Field>
            <Slider label="Sharpen the scans" min={0} max={100} defaultValue={40} format={percent} />
            <Slider label="Lighten the paper" min={0} max={100} defaultValue={65} format={percent} />
            <Field>
              <FieldLabel>Who may publish</FieldLabel>
              <RadioGroup aria-label="Who may publish" defaultValue="owner">
                <Radio value="owner">Only me</Radio>
                <Radio value="editors">Editors</Radio>
                <Radio value="all">Everyone in the project</Radio>
              </RadioGroup>
            </Field>
            <Switch defaultChecked>Tell the team about a new chapter</Switch>
            <Switch>Keep the original text on the page</Switch>
          </div>
        </SheetBody>
        <SheetActions>
          <SheetClose>Cancel</SheetClose>
          <SheetClose variant="solid">Save</SheetClose>
        </SheetActions>
        <SheetDismiss aria-label="Close" />
      </SheetPopup>
    </Sheet>
  )
}

export function Island() {
  return (
    <Sheet>
      <SheetTrigger variant="raised">Open the island</SheetTrigger>
      <SheetPopup>
        <SheetTitle>Page 12</SheetTitle>
        <SheetDescription>1,440 × 2,048 px, changed today at 14:20 by Ada.</SheetDescription>
        <Textarea aria-label="Note" placeholder="Leave a note for the next person" />
        <SheetActions>
          <SheetClose variant="solid">Done</SheetClose>
        </SheetActions>
        <SheetDismiss aria-label="Close" />
      </SheetPopup>
    </Sheet>
  )
}

export function Edge() {
  return (
    <Sheet>
      <SheetTrigger variant="raised">Open at the edge</SheetTrigger>
      <SheetPopup variant="edge">
        <SheetTitle>Page 12</SheetTitle>
        <SheetDescription>1,440 × 2,048 px, changed today at 14:20 by Ada.</SheetDescription>
        <Textarea aria-label="Note" placeholder="Leave a note for the next person" />
        <SheetActions>
          <SheetClose variant="solid">Done</SheetClose>
        </SheetActions>
        <SheetDismiss aria-label="Close" />
      </SheetPopup>
    </Sheet>
  )
}

export function Bottom() {
  return (
    <Sheet side="bottom">
      <SheetTrigger variant="raised">Open from the bottom</SheetTrigger>
      <SheetPopup>
        <SheetTitle>Page 12</SheetTitle>
        <SheetDescription>1,440 × 2,048 px, changed today at 14:20 by Ada.</SheetDescription>
        <Textarea aria-label="Note" placeholder="Leave a note for the next person" />
        <SheetActions>
          <SheetClose variant="solid">Done</SheetClose>
        </SheetActions>
      </SheetPopup>
    </Sheet>
  )
}

export function Beside() {
  return (
    <Sheet modal={false}>
      <SheetTrigger variant="raised">Open beside the page</SheetTrigger>
      <SheetPopup>
        <SheetTitle>Page 12</SheetTitle>
        <SheetDescription>1,440 × 2,048 px, changed today at 14:20 by Ada.</SheetDescription>
        <Textarea aria-label="Note" placeholder="Leave a note for the next person" />
        <SheetDismiss aria-label="Close" />
      </SheetPopup>
    </Sheet>
  )
}

export function Inspect() {
  const [open, setOpen] = useState(false)
  const [id, setId] = useState('1')
  const chapter = CHAPTERS.find((item) => item.id === id)
  return (
    <div className="w-64">
      <Tree
        aria-label="Chapters"
        nodes={CHAPTERS.map(({ id: key, label, pages }) => ({ id: key, label, trail: pages }))}
        selected={open ? id : null}
        onSelectedChange={(next) => {
          setId(next)
          setOpen(true)
        }}
      />
      <Sheet modal={false} open={open} onOpenChange={setOpen}>
        <SheetPopup initialFocus={false}>
          <SheetTitle>{chapter?.label}</SheetTitle>
          <SheetDescription>
            {chapter?.pages} pages, translated by{' '}
            <PreviewCard content={<PreviewCardHeader title="Ada Lovelace" description="Translator, Japanese to Polish" />}>
              <Link href="#ada">Ada Lovelace</Link>
            </PreviewCard>
          </SheetDescription>
          <Text as="p">{chapter?.note}</Text>
          <SheetDismiss aria-label="Close" />
        </SheetPopup>
      </Sheet>
    </div>
  )
}

export function Filters() {
  const [stages, setStages] = useState(STAGES)
  return (
    <Sheet side="left">
      <SheetTrigger variant="outline">Filters</SheetTrigger>
      <SheetPopup variant="edge">
        <SheetTitle>Filters</SheetTitle>
        <CheckboxGroup aria-label="Stages" allValues={STAGES} value={stages} onValueChange={setStages}>
          <Checkbox parent>All stages</Checkbox>
          {STAGES.map((stage) => (
            <Checkbox key={stage} value={stage}>
              {stage}
            </Checkbox>
          ))}
        </CheckboxGroup>
        <Slider label="At least this many pages" min={0} max={60} step={5} defaultValue={10} />
        <SheetActions>
          <Button onClick={() => setStages(STAGES)}>Reset</Button>
          <SheetClose variant="solid">Show chapters</SheetClose>
        </SheetActions>
      </SheetPopup>
    </Sheet>
  )
}

export function Search() {
  const [open, setOpen] = useState(false)
  const [place, setPlace] = useState('Chapter 1')
  return (
    <Sheet side="left" open={open} onOpenChange={setOpen}>
      <SheetTrigger variant="outline">{place}</SheetTrigger>
      <SheetPopup initialFocus>
        <SheetTitle>Go to a chapter</SheetTitle>
        <Command
          aria-label="Chapters"
          placeholder="Name or number"
          empty="No such chapter"
          groups={[{ options: PLACES }]}
          rows={12}
          onSelect={({ label }) => {
            setPlace(label)
            setOpen(false)
          }}
        />
        <SheetDismiss aria-label="Close" />
      </SheetPopup>
    </Sheet>
  )
}

export function LongList() {
  const [speaker, setSpeaker] = useState('Speaker 1')
  return (
    <Sheet side="bottom">
      <SheetTrigger variant="outline">{speaker}</SheetTrigger>
      <SheetPopup variant="edge">
        <SheetTitle>Who says it?</SheetTitle>
        <SheetBody aria-label="Speakers">
          <RadioGroup aria-label="Speakers" value={speaker} onValueChange={setSpeaker}>
            {SPEAKERS.map((name) => (
              <Radio key={name} value={name}>
                {name}
              </Radio>
            ))}
          </RadioGroup>
        </SheetBody>
        <SheetActions>
          <SheetClose variant="solid">Done</SheetClose>
        </SheetActions>
      </SheetPopup>
    </Sheet>
  )
}

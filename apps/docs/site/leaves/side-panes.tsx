'use client'

import { Button } from '@mattymroz/tessera/button'
import { Field, FieldLabel } from '@mattymroz/tessera/field'
import { NumberField } from '@mattymroz/tessera/number-field'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import { Pill } from '@mattymroz/tessera/sliding/pill-element'
import { usePill } from '@mattymroz/tessera/sliding/pill'
import { Slider } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { Textarea } from '@mattymroz/tessera/textarea'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { Tree } from '@mattymroz/tessera/tree'
import FileText from 'lucide-react/icons/file-text'
import Folder from 'lucide-react/icons/folder'
import FolderOpen from 'lucide-react/icons/folder-open'
import ImageIcon from 'lucide-react/icons/image'
import PanelTop from 'lucide-react/icons/panel-top'
import Type from 'lucide-react/icons/type'
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { PAGES, useIssue } from './issue'
import { PageArt } from './page-art'

// ── Constants ─────────────────────────────────────────────────────────────────

const PAGE = 'button'

const LAYERS = [
  {
    id: 'head',
    label: 'Head',
    icon: <PanelTop />,
    children: [
      { id: 'title', label: 'Title', icon: <Type /> },
      { id: 'rubric', label: 'Rubric', icon: <Type /> },
    ],
  },
  {
    id: 'body',
    label: 'Body',
    icon: <PanelTop />,
    children: [
      { id: 'picture', label: 'Picture', icon: <ImageIcon /> },
      { id: 'text', label: 'Text in columns', icon: <Type /> },
      { id: 'quote', label: 'Quote', icon: <Type /> },
    ],
  },
  { id: 'number', label: 'Page number', icon: <Type /> },
]

const PHOTOS = Array.from({ length: 24 }, (_, index) => ({ id: `photo-${index + 1}`, label: `long-street-${String(index + 1).padStart(3, '0')}.jpg`, icon: <ImageIcon /> }))

const FILES = [
  {
    id: 'texts',
    label: 'Texts',
    icon: <Folder />,
    openIcon: <FolderOpen />,
    trail: 3,
    children: ['the-night-baker.txt', 'tram-number-nine.txt', 'seven-coats.txt'].map((label) => ({ id: label, label, icon: <FileText /> })),
  },
  { id: 'photos', label: 'Photos', icon: <Folder />, openIcon: <FolderOpen />, trail: PHOTOS.length, children: PHOTOS },
]

const percent = (value: number): string => `${value}%`
const pixels = (value: number): string => `${value} px`

// ── Frame ─────────────────────────────────────────────────────────────────────

function List({ label, children }: { readonly label: string; readonly children: ReactNode }) {
  return (
    <div className="flex h-full flex-col">
      <ScrollArea aria-label={label}>
        <div className="p-inset">{children}</div>
      </ScrollArea>
    </div>
  )
}

function Form({ label, children }: { readonly label: string; readonly children: ReactNode }) {
  return (
    <div className="flex h-full flex-col">
      <ScrollArea aria-label={label}>
        <div className="flex flex-col gap-card px-card pt-group pb-card">{children}</div>
      </ScrollArea>
    </div>
  )
}

// ── Panes ─────────────────────────────────────────────────────────────────────

export function PagesPane() {
  const { number, showPage } = useIssue()
  const list = useRef<HTMLDivElement>(null)
  const { container: chosenIn, pill: chosen, select: choose } = usePill({ axis: 'x', items: PAGE })
  const { container: hoverIn, pill: hover, select: point } = usePill({ axis: 'x', items: PAGE, hover: true })

  useLayoutEffect(() => {
    const current = list.current?.querySelector<HTMLElement>('[aria-current="page"]') ?? null
    choose(current, null)
    point(null, current)
  })

  return (
    <List label="Pages">
      <div
        ref={(node) => {
          list.current = node
          chosenIn(node)
          hoverIn(node)
        }}
        className="grid grid-cols-[repeat(auto-fill,minmax(72px,1fr))] gap-inset"
      >
        <Pill variant="hover" pill={hover} />
        <Pill variant="active" pill={chosen} />
        {PAGES.map(({ id, title, kind }, index) => (
          <button
            key={id}
            type="button"
            aria-label={`Page ${index + 1}, ${title}`}
            aria-current={number === index + 1 ? 'page' : undefined}
            data-recipe="surface"
            data-surface="bar"
            data-focus="inset"
            onClick={() => showPage(index + 1)}
          >
            <span className="flex flex-col items-center gap-inset p-group">
              <PageArt kind={kind} />
              <Text variant="description" numeric>
                {index + 1}
              </Text>
            </span>
          </button>
        ))}
      </div>
    </List>
  )
}

export function LayersPane() {
  return (
    <List label="Layers">
      <Tree aria-label="Layers" nodes={LAYERS} defaultExpanded={['head', 'body']} defaultSelected="text" />
    </List>
  )
}

export function PropertiesPane() {
  const { style, changeStyle } = useIssue()
  return (
    <Form label="Properties">
      <Field>
        <FieldLabel>Columns</FieldLabel>
        <ToggleGroup aria-label="Columns" value={style.columns} onValueChange={(columns) => changeStyle({ columns }, 'Change the columns')}>
          {['1', '2', '3'].map((count) => (
            <ToggleGroupItem key={count} value={count}>
              {count}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </Field>
      <Slider label="Margin" min={0} max={64} step={4} value={style.margin} format={pixels} onValueChange={(margin) => changeStyle({ margin }, 'Change the margin')} />
      <Slider label="Picture" min={20} max={100} step={5} value={style.picture} format={percent} onValueChange={(picture) => changeStyle({ picture }, 'Change the picture')} />
      <div className="grid grid-cols-1 gap-group @min-[240px]:grid-cols-2">
        <NumberField aria-label="Width" start="W" unit="mm" min={80} max={420} defaultValue={210} />
        <NumberField aria-label="Height" start="H" unit="mm" min={80} max={594} defaultValue={280} />
      </div>
      <Switch checked={style.numbers} onCheckedChange={(numbers) => changeStyle({ numbers }, numbers ? 'Show the page number' : 'Hide the page number')}>
        Page number
      </Switch>
    </Form>
  )
}

export function HistoryPane() {
  const { steps, goBack } = useIssue()
  return (
    <List label="History">
      <Tree aria-label="History" lines="none" chevron={false} nodes={steps.map(({ id, text }) => ({ id, label: text }))} selected={steps.at(-1)?.id ?? null} onSelectedChange={goBack} />
    </List>
  )
}

export function NotesPane() {
  const { noted, setNoted } = useIssue()
  return (
    <Form label="Notes">
      <Textarea aria-label="Notes" defaultValue={'Ask Marta about the shutters.\nThe second photo is too dark.'} placeholder="Write a note" onChange={() => setNoted(false)} />
      <div>
        <Button variant="soft" disabled={noted} onClick={() => setNoted(true)}>
          Save
        </Button>
      </div>
      <Text as="p" variant="description">
        Type here, then take the panel somewhere else. The text stays.
      </Text>
    </Form>
  )
}

export function FilesPane() {
  return (
    <List label="Files">
      <Tree aria-label="Files" nodes={FILES} defaultExpanded={['photos']} />
    </List>
  )
}

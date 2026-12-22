'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { EmptyState } from '@mattymroz/tessera/empty-state'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Item, ItemList } from '@mattymroz/tessera/item'
import { Kbd } from '@mattymroz/tessera/kbd'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import { SearchField } from '@mattymroz/tessera/search-field'
import { ShortcutField, useShortcut, useShortcutCaps } from '@mattymroz/tessera/shortcut-field'
import { Text } from '@mattymroz/tessera/text'
import SearchX from 'lucide-react/icons/search-x'
import { useState } from 'react'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const GERMAN = { ctrl: 'Strg', shift: 'Umschalt', space: 'Leertaste' }
const ACTIONS = ['Find a page', 'Save', 'Read aloud', 'Next page', 'Previous page', 'Make the page bigger', 'Make the page smaller', 'Show the notes', 'Hide everything except the page', 'Export every chapter as one vertical video']
const DEFAULTS: Readonly<Record<string, string>> = {
  'Find a page': 'mod+k',
  Save: 'mod+s',
  'Read aloud': 'mod+shift+l',
  'Next page': 'pagedown',
  'Previous page': 'pageup',
  'Make the page bigger': 'mod+plus',
  'Make the page smaller': 'mod+-',
  'Show the notes': 'mod+alt+n',
  'Hide everything except the page': 'f',
}

export function Preview() {
  const [query, setQuery] = useState('')
  const [shortcuts, setShortcuts] = useState(DEFAULTS)
  const shown = ACTIONS.filter((action) => action.toLowerCase().includes(query.trim().toLowerCase()))
  const twinOf = (action: string) => ACTIONS.find((other) => other !== action && shortcuts[other] && shortcuts[other] === shortcuts[action])
  return (
    <div className="w-full max-w-120">
      <Card container>
        <CardHeader
          level={2}
          title="Shortcuts"
          action={
            <Button size="sm" disabled={shortcuts === DEFAULTS} onClick={() => setShortcuts(DEFAULTS)}>
              Restore all
            </Button>
          }
        />
        <SearchField aria-label="Find an action" placeholder="Find an action" clearLabel="Clear the search" value={query} onValueChange={setQuery} />
        <div className="-mx-3 grid h-72 grid-rows-1">
          {shown.length > 0 ? (
            <ScrollArea aria-label="Actions">
              <div className="flex flex-col gap-group px-3 py-inset">
                {shown.map((action) => {
                  const twin = twinOf(action)
                  return (
                    <Field key={action} invalid={twin !== undefined}>
                      <FieldLabel>{action}</FieldLabel>
                      <ShortcutField
                        placeholder="No shortcut"
                        recordingLabel="Press the keys"
                        clearLabel={`Clear the shortcut of ${action}`}
                        value={shortcuts[action] ?? ''}
                        onValueChange={(keys) => setShortcuts({ ...shortcuts, [action]: keys })}
                      />
                      <FieldError match={twin !== undefined}>{`Also used by “${twin}”`}</FieldError>
                    </Field>
                  )
                })}
              </div>
            </ScrollArea>
          ) : (
            <EmptyState level={3} icon={<SearchX />} title="No such action" description="Press Escape to see all of them." />
          )}
        </div>
      </Card>
    </div>
  )
}

export function Apart() {
  return (
    <div className="grid w-full max-w-64">
      <ShortcutField aria-label="Read aloud" placeholder="No shortcut" recordingLabel="Press the keys" clearLabel="Clear the shortcut" defaultValue="mod+shift+l" />
    </div>
  )
}

export function Joined() {
  return (
    <div className="grid w-full max-w-64">
      <ShortcutField caps="joined" aria-label="Read aloud" placeholder="No shortcut" recordingLabel="Press the keys" clearLabel="Clear the shortcut" defaultValue="mod+shift+l" />
    </div>
  )
}

export function InRow() {
  return (
    <div className="w-full max-w-72">
      <Card>
        <ItemList aria-label="Shortcuts">
          <Item title="Read aloud" actions={<ShortcutField variant="inline" aria-label="Read aloud" placeholder="No shortcut" recordingLabel="Press the keys" defaultValue="mod+shift+l" />} />
          <Item title="Next page" actions={<ShortcutField variant="inline" aria-label="Next page" placeholder="No shortcut" recordingLabel="Press the keys" defaultValue="pagedown" />} />
          <Item title="Show the notes" actions={<ShortcutField variant="inline" aria-label="Show the notes" placeholder="No shortcut" recordingLabel="Press the keys" />} />
        </ItemList>
      </Card>
    </div>
  )
}

export function Working() {
  const [shortcut, setShortcut] = useState('mod+shift+s')
  const [saved, setSaved] = useState(0)
  const caps = useShortcutCaps(shortcut)
  const save = () => setSaved((times) => times + 1)
  useShortcut(shortcut, save)
  return (
    <div className="w-full max-w-80">
      <Card>
        <Field>
          <FieldLabel>Save the page</FieldLabel>
          <FieldDescription>Record other keys, then press them.</FieldDescription>
          <ShortcutField placeholder="No shortcut" recordingLabel="Press the keys" clearLabel="Clear the shortcut" value={shortcut} onValueChange={setShortcut} />
        </Field>
        <div className="flex items-center justify-between gap-group">
          <Button variant="soft" onClick={save}>
            Save
            {caps.length > 0 && <Kbd keys={caps} />}
          </Button>
          <Text variant="description" role="status" numeric>
            {`Saved ${saved} times`}
          </Text>
        </div>
      </Card>
    </div>
  )
}

export function OtherKeyboard() {
  return (
    <div className="flex w-full max-w-64 flex-col gap-group">
      <ShortcutField aria-label="Vorlesen" placeholder="Kein Kürzel" recordingLabel="Tasten drücken" clearLabel="Kürzel löschen" keyNames={GERMAN} defaultValue="mod+shift+l" />
      <ShortcutField aria-label="Nächste Seite" placeholder="Kein Kürzel" recordingLabel="Tasten drücken" clearLabel="Kürzel löschen" keyNames={GERMAN} defaultValue="space" />
    </div>
  )
}

export function States() {
  return (
    <div className="flex w-full max-w-64 flex-col gap-group">
      <ShortcutField aria-label="Empty" placeholder="No shortcut" recordingLabel="Press the keys" clearLabel="Clear the shortcut" />
      <ShortcutField aria-label="With keys" placeholder="No shortcut" recordingLabel="Press the keys" clearLabel="Clear the shortcut" defaultValue="mod+k" />
      <ShortcutField aria-label="Taken" placeholder="No shortcut" recordingLabel="Press the keys" clearLabel="Clear the shortcut" defaultValue="mod+k" aria-invalid />
      <ShortcutField aria-label="Off" placeholder="No shortcut" recordingLabel="Press the keys" clearLabel="Clear the shortcut" defaultValue="mod+k" disabled />
    </div>
  )
}

export function Sizes() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-group">
      {SIZES.map((size) => (
        <ShortcutField key={size} size={size} aria-label={`Shortcut, ${size}`} placeholder="No shortcut" recordingLabel="Press the keys" clearLabel="Clear the shortcut" defaultValue="mod+shift+k" />
      ))}
    </div>
  )
}

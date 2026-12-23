'use client'

import { Button } from '@mattymroz/tessera/button'
import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'
import { toast } from '@mattymroz/tessera/toast'
import Bell from 'lucide-react/icons/bell'
import { useEffect, useState } from 'react'

const EXPORT_TIME = 1600
const SERIES = ['Night train', 'The first snow', 'The road home'] as const

function exportPages(): void {
  const progress = toast({ busy: true, title: 'Exporting 24 pages', closeLabel: 'Close' })
  setTimeout(() => progress.update({ busy: false, tone: 'success', title: 'Export ready', description: 'chapter-12.zip, 48 MB' }), EXPORT_TIME)
}

export function Preview() {
  const [isThere, setThere] = useState(true)
  const remove = (): void => {
    setThere(false)
    toast({ title: 'Chapter 12 moved to trash', action: { title: 'Undo', onSelect: () => setThere(true) }, closeLabel: 'Close' })
  }
  return (
    <Group>
      <Button variant="soft" onClick={() => toast({ tone: 'success', title: 'Chapter 12 saved', closeLabel: 'Close' })}>
        Save
      </Button>
      <Button variant="soft" onClick={exportPages}>
        Export
      </Button>
      <Button variant="soft" tone="danger" onClick={remove}>
        Delete
      </Button>
      <Text quiet>{isThere ? 'Chapter 12 is in the library.' : 'Chapter 12 is in the trash.'}</Text>
    </Group>
  )
}

export function Tones() {
  return (
    <Group>
      <Button variant="soft" onClick={() => toast({ tone: 'success', title: 'Invite sent', description: 'ada@tessera.dev', closeLabel: 'Close' })}>
        Success
      </Button>
      <Button variant="soft" onClick={() => toast({ tone: 'info', title: 'Version 23.12 is ready', action: { title: 'Restart', onSelect: () => undefined }, closeLabel: 'Close' })}>
        Info
      </Button>
      <Button variant="soft" onClick={() => toast({ tone: 'warning', title: 'The disk is almost full', description: '1.3 GB left', closeLabel: 'Close' })}>
        Warning
      </Button>
      <Button
        variant="soft"
        onClick={() => toast({ tone: 'danger', title: 'Chapter 12 is not saved', description: 'The server does not answer. Your changes wait on this computer.', closeLabel: 'Close' })}
      >
        Danger
      </Button>
    </Group>
  )
}

export function Stack() {
  const showAll = (): void => {
    for (const title of SERIES) toast({ icon: <Bell />, title, description: 'A new chapter', closeLabel: 'Close' })
  }
  return (
    <Button variant="soft" onClick={showAll}>
      Show three
    </Button>
  )
}

export function Extremes() {
  useEffect(() => {
    const start = setTimeout(() =>
      toast({
        tone: 'danger',
        title: 'A sentence so long that it takes two lines in every toast and is cut after them, because a toast is read in a moment',
        description: 'Averyveryverylongwordwithoutasinglespaceinsideit and a description that also ends after two lines of its own',
        action: { title: 'Try again', onSelect: () => undefined },
        closeLabel: 'Close',
      }),
    )
    return () => clearTimeout(start)
  }, [])
  return <Text quiet>A toast stands in the corner.</Text>
}

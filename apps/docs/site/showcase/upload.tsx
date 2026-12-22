import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Progress } from '@mattymroz/tessera/progress'
import { ProgressRing } from '@mattymroz/tessera/progress-ring'
import { createToasts, Toaster } from '@mattymroz/tessera/toast'
import { useState } from 'react'

const CHAPTERS = 8

const percent = (value: number) => `${value}%`
const chapters = (value: number) => `${value} of ${CHAPTERS}`

export function Upload() {
  const [toasts] = useState(createToasts)
  const say = (title: string) => toasts.add({ title, action: { label: 'Undo', onClick: () => toasts.close() } })
  return (
    <Card>
      <CardHeader level={3} title="Publishing" description="52% done, about 4 minutes left" action={<ProgressRing size="lg" aria-label="Whole job" value={52} max={100} format={percent} />} />
      <div className="flex flex-col gap-card">
        <Progress label="Uploading 12 pages" value={64} max={100} format={percent} />
        <Progress label="Chapters translated" value={3} max={CHAPTERS} segments={CHAPTERS} format={chapters} />
      </div>
      <CardActions>
        <Button variant="soft" onClick={() => say('Publishing canceled')}>
          Cancel
        </Button>
        <Button variant="soft" onClick={() => say('Publishing paused')}>
          Pause
        </Button>
      </CardActions>
      <Toaster toasts={toasts} aria-label="Notifications" closeLabel="Close" />
    </Card>
  )
}

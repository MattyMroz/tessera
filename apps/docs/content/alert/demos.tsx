'use client'

import { Alert } from '@mattymroz/tessera/alert'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import CircleAlert from 'lucide-react/icons/circle-alert'
import CircleCheck from 'lucide-react/icons/circle-check'
import Info from 'lucide-react/icons/info'
import TriangleAlert from 'lucide-react/icons/triangle-alert'
import { useState } from 'react'

export function Preview() {
  return (
    <div className="flex w-full max-w-88 flex-col gap-group">
      <Alert role="note" icon={<Info />} title="Backups run every night">
        The last one finished at 2:14 and took 1.2 GB.
      </Alert>
      <Alert role="note" tone="danger" icon={<CircleAlert />} title="The file was not saved">
        The disk is full. Free 2 GB and save again.
      </Alert>
    </div>
  )
}

export function Titled() {
  return (
    <div className="w-full max-w-80">
      <Alert role="note" tone="danger" icon={<CircleAlert />} title="The file was not saved">
        The disk is full. Free 2 GB and save again.
      </Alert>
    </div>
  )
}

export function OneLine() {
  return (
    <div className="w-full max-w-80">
      <Alert role="note" tone="danger" icon={<CircleAlert />}>
        The disk is full, so the file was not saved.
      </Alert>
    </div>
  )
}

export function Bare() {
  return (
    <div className="w-full max-w-80">
      <Alert role="note" tone="danger" title="The file was not saved">
        The disk is full. Free 2 GB and save again.
      </Alert>
    </div>
  )
}

export function Neutral() {
  return (
    <div className="w-full max-w-80">
      <Alert role="note" icon={<CircleAlert />} title="The file was not saved">
        The disk is full. Free 2 GB and save again.
      </Alert>
    </div>
  )
}

export function AfterAction() {
  const [failed, setFailed] = useState(false)
  return (
    <div className="w-full max-w-80">
      <Card>
        <CardHeader level={4} title="Render server" description="localhost:8721" />
        {failed && (
          <Alert tone="danger" icon={<CircleAlert />}>
            No answer. Is the server running?
          </Alert>
        )}
        <CardActions>
          <Button variant="solid" onClick={() => setFailed(!failed)}>
            {failed ? 'Try again' : 'Connect'}
          </Button>
        </CardActions>
      </Card>
    </div>
  )
}

export function Tones() {
  return (
    <div className="flex w-full max-w-88 flex-col gap-group">
      <Alert role="note" tone="info" icon={<Info />}>
        A new version is ready to install.
      </Alert>
      <Alert role="note" tone="success" icon={<CircleCheck />}>
        All 24 files are uploaded.
      </Alert>
      <Alert role="note" tone="warning" icon={<TriangleAlert />}>
        Your card expires in 6 days.
      </Alert>
      <Alert role="note" tone="danger" icon={<CircleAlert />}>
        The payment was declined.
      </Alert>
    </div>
  )
}

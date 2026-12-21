'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Progress } from '@mattymroz/tessera/progress'
import { useState } from 'react'

const STEPS = 5

const percent = (value: number) => `${value}%`
const gigabytes = (value: number) => `${value} GB`
const chapters = (value: number) => `${value} of ${STEPS}`

export function Preview() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-8">
      <Progress label="Uploading 12 pages" value={64} max={100} format={percent} />
      <Progress label="Chapters translated" value={3} max={STEPS} segments={STEPS} format={chapters} />
      <Progress label="Looking for updates" value={null} max={100} />
    </div>
  )
}

export function Above() {
  return (
    <div className="w-full max-w-64">
      <Progress label="Uploading 12 pages" value={64} max={100} format={percent} />
    </div>
  )
}

export function Beside() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-group">
      <Progress layout="beside" label="Images" value={48} max={100} format={gigabytes} />
      <Progress layout="beside" label="Fonts" value={6} max={100} format={gigabytes} />
      <Progress layout="beside" label="Models" value={82} max={100} format={gigabytes} />
    </div>
  )
}

export function Bare() {
  return (
    <div className="w-full max-w-64">
      <Progress aria-label="Uploading 12 pages" value={64} max={100} format={percent} />
    </div>
  )
}

export function Segments() {
  return (
    <div className="w-full max-w-64">
      <Progress label="Chapters translated" value={3} max={STEPS} segments={STEPS} format={chapters} />
    </div>
  )
}

export function Steps() {
  const [done, setDone] = useState(2)
  return (
    <div className="w-full max-w-72">
      <Card>
        <div className="flex flex-col gap-card">
          <Progress label="Set up the project" value={done} max={STEPS} segments={STEPS} format={chapters} />
          <div className="flex gap-inset">
            <Button variant="solid" disabled={done === STEPS} onClick={() => setDone(done + 1)}>
              Next step
            </Button>
            <Button disabled={done === 0} onClick={() => setDone(done - 1)}>
              Back
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

export function Unknown() {
  return (
    <div className="w-full max-w-64">
      <Progress label="Looking for updates" value={null} max={100} />
    </div>
  )
}

export function Tones() {
  return (
    <div className="flex w-full max-w-64 flex-col gap-card">
      <Progress tone="success" label="page-12.png" value={100} max={100} format={percent} />
      <Progress tone="danger" label="page-13.png" value={38} max={100} format={() => 'Failed'} />
    </div>
  )
}

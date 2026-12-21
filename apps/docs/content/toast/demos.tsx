'use client'

import { Button } from '@mattymroz/tessera/button'
import { createToasts, Toaster } from '@mattymroz/tessera/toast'
import { useState } from 'react'

const WORK = 2000

const toasts = createToasts()
const still = createToasts()
const fading = createToasts()
const sliding = createToasts()
const tones = createToasts()
const tinted = createToasts()
const undo = createToasts()
const work = createToasts()

export function Preview() {
  return (
    <>
      <Button variant="soft" onClick={() => toasts.add({ tone: 'success', title: 'Report exported', description: '24 pages, 18 MB' })}>
        Export the report
      </Button>
      <Button variant="soft" onClick={() => toasts.add({ title: 'Link copied' })}>
        Copy the link
      </Button>
      <Button
        variant="soft"
        onClick={() =>
          toasts.add({ tone: 'danger', title: 'The file was not sent', description: 'The connection was lost.', action: { label: 'Try again', onClick: () => toasts.add({ tone: 'success', title: 'File sent' }) } })
        }
      >
        Send the file
      </Button>
      <Toaster toasts={toasts} aria-label="Notifications" closeLabel="Close" />
    </>
  )
}

export function NoEntrance() {
  return (
    <div className="relative flex h-44 w-full items-start justify-center">
      <Button variant="soft" onClick={() => still.add({ tone: 'success', title: 'Changes saved' })}>
        Save changes
      </Button>
      <Toaster toasts={still} enter="none" within="parent" align="center" aria-label="Notifications" closeLabel="Close" />
    </div>
  )
}

export function Fade() {
  return (
    <div className="relative flex h-44 w-full items-start justify-center">
      <Button variant="soft" onClick={() => fading.add({ tone: 'success', title: 'Changes saved' })}>
        Save changes
      </Button>
      <Toaster toasts={fading} enter="fade" within="parent" align="center" aria-label="Notifications" closeLabel="Close" />
    </div>
  )
}

export function Slide() {
  return (
    <div className="relative flex h-44 w-full items-start justify-center">
      <Button variant="soft" onClick={() => sliding.add({ tone: 'success', title: 'Changes saved' })}>
        Save changes
      </Button>
      <Toaster toasts={sliding} enter="slide" within="parent" align="center" aria-label="Notifications" closeLabel="Close" />
    </div>
  )
}

export function Tones() {
  return (
    <>
      <Button variant="soft" onClick={() => tones.add({ title: 'Link copied' })}>
        Neutral
      </Button>
      <Button variant="soft" onClick={() => tones.add({ tone: 'success', title: 'Report exported' })}>
        Success
      </Button>
      <Button variant="soft" onClick={() => tones.add({ tone: 'info', title: 'A new version is ready' })}>
        Info
      </Button>
      <Button variant="soft" onClick={() => tones.add({ tone: 'warning', title: 'Almost out of space', description: '1.2 GB of 20 GB left' })}>
        Warning
      </Button>
      <Button variant="soft" onClick={() => tones.add({ tone: 'danger', title: 'The file was not sent' })}>
        Danger
      </Button>
      <Toaster toasts={tones} aria-label="Notifications" closeLabel="Close" />
    </>
  )
}

export function Tinted() {
  return (
    <>
      <Button variant="soft" onClick={() => tinted.add({ tone: 'success', title: 'Report exported', description: '24 pages, 18 MB' })}>
        It worked
      </Button>
      <Button variant="soft" onClick={() => tinted.add({ tone: 'danger', title: 'The file was not sent', description: 'The connection was lost.' })}>
        It failed
      </Button>
      <Toaster tinted toasts={tinted} aria-label="Notifications" closeLabel="Close" />
    </>
  )
}

export function Undo() {
  const [pages, setPages] = useState(12)
  const remove = () => {
    setPages(pages - 1)
    undo.add({ title: `Page ${pages} deleted`, action: { label: 'Undo', onClick: () => setPages((left) => left + 1) } })
  }
  return (
    <>
      <span>{pages} pages</span>
      <Button variant="soft" disabled={pages === 1} onClick={remove}>
        Delete the last page
      </Button>
      <Toaster toasts={undo} aria-label="Notifications" closeLabel="Close" />
    </>
  )
}

export function Work() {
  const run = () => {
    const id = work.add({ busy: true, title: 'Exporting the report' })
    window.setTimeout(() => work.update(id, { busy: false, tone: 'success', title: 'Report exported' }), WORK)
  }
  return (
    <>
      <Button variant="soft" onClick={run}>
        Export the report
      </Button>
      <Toaster toasts={work} aria-label="Notifications" closeLabel="Close" />
    </>
  )
}

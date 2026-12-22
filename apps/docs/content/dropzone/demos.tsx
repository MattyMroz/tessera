'use client'

import { Dropzone, DropzoneFile, DropzoneFiles, type FileRejection } from '@mattymroz/tessera/dropzone'
import { Sheet, SheetActions, SheetBody, SheetClose, SheetDescription, SheetPopup, SheetTitle, SheetTrigger } from '@mattymroz/tessera/sheet'
import { Switch } from '@mattymroz/tessera/switch'
import { useEffect, useState } from 'react'

type Upload = { readonly id: string; readonly name: string; readonly bytes: number; readonly sent: number; readonly preview?: string | File; readonly failed?: boolean }

const KILOBYTE = 1024
const MEGABYTE = KILOBYTE * KILOBYTE
const MOST = 10 * MEGABYTE
const PACE = MEGABYTE / 8
const AT_ONCE = 3
const PICTURES = 'image/png,image/jpeg,image/webp'

const PAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 90 120' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%23f6f6f8' d='M-9-9h108v138H-9z'/%3E%3Cpath fill='%23d4d4da' d='M8 8h74v44H8z'/%3E%3Cpath fill='%23232327' d='M8 58h34v54H8z'/%3E%3Cpath fill='%2386868f' d='M48 58h34v24H48zM48 88h34v24H48z'/%3E%3Cellipse cx='58' cy='22' rx='16' ry='9' fill='%23f6f6f8'/%3E%3C/svg%3E"
const COVER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 90 120' preserveAspectRatio='xMidYMid slice'%3E%3Cpath fill='%23232327' d='M-9-9h108v138H-9z'/%3E%3Ccircle cx='60' cy='34' r='14' fill='%23f6f6f8'/%3E%3Cpath fill='%2386868f' d='m-9 102 39-44 22 24 14-12 33 36v24H-9z'/%3E%3Cpath fill='%23d4d4da' d='M-9 107c36-12 72-10 108 0v23H-9z'/%3E%3C/svg%3E"

const THREE: readonly Upload[] = [
  { id: 'one', name: 'page-01.png', bytes: 4.2 * MEGABYTE, sent: 4.2 * MEGABYTE, preview: PAGE },
  { id: 'two', name: 'page-02-cleaned-and-scanned-again-at-600-dpi.png', bytes: 8.4 * MEGABYTE, sent: 2.1 * MEGABYTE, preview: COVER },
  { id: 'three', name: 'page-03.png', bytes: 3.8 * MEGABYTE, sent: 1.5 * MEGABYTE, failed: true },
]
const CHAPTER: readonly Upload[] = Array.from({ length: 24 }, (_, index) => ({
  id: `page-${index}`,
  name: `page-${String(index + 1).padStart(2, '0')}.png`,
  bytes: 4 * MEGABYTE,
  sent: Math.min(4, Math.max(0, 9 - index)) * MEGABYTE,
  preview: index % 5 === 0 ? COVER : PAGE,
}))

const amount = (bytes: number) => (bytes < MEGABYTE ? `${Math.ceil(bytes / KILOBYTE)} KB` : `${(bytes / MEGABYTE).toFixed(1)} MB`)
const isDone = ({ bytes, sent }: Upload) => sent === bytes
const added = (count: number) => (count === 1 ? '1 file added' : `${count} files added`)
const release = (count: number, fits: boolean) => (fits ? `Release to add ${count === 1 ? 'the file' : `${count} files`}` : 'Only pictures can be added')

function explain([first, ...others]: readonly FileRejection[]) {
  const reasons = { folder: 'is a folder', type: 'is not a picture', size: 'is over 10 MB', count: 'is one too many' }
  return first ? `${first.name} ${reasons[first.problem]}${others.length > 0 ? `, and ${others.length} more` : ''}` : ''
}

function detailOf({ bytes, sent, failed }: Upload) {
  if (failed) return 'The connection was lost'
  if (sent === 0) return 'Waiting'
  return sent < bytes ? `${amount(sent)} of ${amount(bytes)}` : amount(bytes)
}

function sendMore(uploads: readonly Upload[]) {
  const sending = uploads.filter((upload) => !isDone(upload) && !upload.failed).slice(0, AT_ONCE)
  return uploads.map((upload) => (sending.includes(upload) ? { ...upload, sent: Math.min(upload.bytes, upload.sent + PACE) } : upload))
}

function useUploads(start: readonly Upload[], running = true) {
  const [uploads, setUploads] = useState(start)
  const busy = running && uploads.some((upload) => !isDone(upload) && !upload.failed)
  useEffect(() => {
    if (!busy) return
    const clock = setInterval(() => setUploads(sendMore), 200)
    return () => clearInterval(clock)
  }, [busy])
  return {
    uploads,
    add: (files: readonly File[]) =>
      setUploads((all) => [...all, ...files.map((file) => ({ id: crypto.randomUUID(), name: file.name, bytes: Math.max(1, file.size), sent: 0, preview: file }))]),
    remove: (id: string) => setUploads((all) => all.filter((upload) => upload.id !== id)),
    retry: (id: string) => setUploads((all) => all.map((upload) => (upload.id === id ? { ...upload, failed: false } : upload))),
  }
}

export function Preview() {
  const { uploads, add, remove, retry } = useUploads(THREE)
  return (
    <div className="flex w-96 max-w-full flex-col gap-card">
      <Dropzone
        variant="row"
        title="Drop pages here"
        description="PNG, JPG or WebP, up to 10 MB"
        browseLabel="Choose"
        dropLabel={release}
        addedLabel={added}
        rejectionLabel={explain}
        accept={PICTURES}
        maxSize={MOST}
        onFiles={add}
      />
      <DropzoneFiles aria-label="Pages">
        {uploads.map((upload) => (
          <DropzoneFile
            key={upload.id}
            name={upload.name}
            preview={upload.preview}
            detail={detailOf(upload)}
            progress={upload.failed ? undefined : upload.sent / upload.bytes}
            done={isDone(upload)}
            failed={upload.failed ?? false}
            onRemove={() => remove(upload.id)}
            removeLabel={`Remove ${upload.name}`}
            {...(upload.failed && { onRetry: () => retry(upload.id), retryLabel: `Try ${upload.name} again` })}
          />
        ))}
      </DropzoneFiles>
    </div>
  )
}

export function Fill() {
  const [count, setCount] = useState(0)
  return (
    <div className="w-80 max-w-full">
      <Dropzone
        title="Drop pages here"
        description={count > 0 ? added(count) : 'PNG, JPG or WebP, up to 10 MB'}
        browseLabel="Choose files"
        dropLabel={release}
        addedLabel={added}
        rejectionLabel={explain}
        accept={PICTURES}
        maxSize={MOST}
        onFiles={(files) => setCount(files.length)}
      />
    </div>
  )
}

export function Dashed() {
  const [count, setCount] = useState(0)
  return (
    <div className="w-80 max-w-full">
      <Dropzone
        dashed
        title="Drop pages here"
        description={count > 0 ? added(count) : 'PNG, JPG or WebP, up to 10 MB'}
        browseLabel="Choose files"
        dropLabel={release}
        addedLabel={added}
        rejectionLabel={explain}
        accept={PICTURES}
        maxSize={MOST}
        onFiles={(files) => setCount(files.length)}
      />
    </div>
  )
}

export function Row() {
  const [cover, setCover] = useState<File>()
  return (
    <div className="flex w-80 max-w-full flex-col gap-card">
      <Dropzone
        variant="row"
        title="Drop a cover here"
        description="PNG or JPG"
        browseLabel="Choose"
        dropLabel={release}
        addedLabel={added}
        rejectionLabel={explain}
        accept="image/png,image/jpeg"
        maxFiles={1}
        onFiles={([file]) => setCover(file)}
      />
      <DropzoneFiles aria-label="Cover">
        {cover && <DropzoneFile name={cover.name} preview={cover} detail={amount(cover.size)} onRemove={() => setCover(undefined)} removeLabel="Remove the cover" />}
      </DropzoneFiles>
    </div>
  )
}

export function Thumbnails() {
  const { uploads, add, remove } = useUploads(THREE.slice(0, 2))
  return (
    <div className="flex w-96 max-w-full flex-col gap-card">
      <DropzoneFiles aria-label="Pages" layout="grid">
        {uploads.map((upload) => (
          <DropzoneFile
            key={upload.id}
            name={upload.name}
            preview={upload.preview}
            detail={isDone(upload) && amount(upload.bytes)}
            progress={upload.sent / upload.bytes}
            done={isDone(upload)}
            onRemove={() => remove(upload.id)}
            removeLabel={`Remove ${upload.name}`}
          />
        ))}
      </DropzoneFiles>
      <Dropzone
        variant="row"
        title="Drop more pages here"
        description="PNG, JPG or WebP"
        browseLabel="Choose"
        dropLabel={release}
        addedLabel={added}
        rejectionLabel={explain}
        accept={PICTURES}
        onFiles={add}
      />
    </div>
  )
}

export function WholePage() {
  const { uploads, add, remove } = useUploads([])
  const [page, setPage] = useState(false)
  return (
    <div className="flex w-96 max-w-full flex-col gap-card">
      <Switch checked={page} onCheckedChange={setPage}>
        Take files from the whole window
      </Switch>
      <Dropzone
        page={page}
        variant="row"
        title={page ? 'Drop pages anywhere' : 'Drop pages here'}
        description="Or paste a picture"
        browseLabel="Choose"
        dropLabel={release}
        addedLabel={added}
        rejectionLabel={explain}
        accept={PICTURES}
        maxSize={MOST}
        onFiles={add}
      />
      <DropzoneFiles aria-label="Pages">
        {uploads.map((upload) => (
          <DropzoneFile
            key={upload.id}
            name={upload.name}
            preview={upload.preview}
            detail={detailOf(upload)}
            progress={upload.sent / upload.bytes}
            done={isDone(upload)}
            onRemove={() => remove(upload.id)}
            removeLabel={`Remove ${upload.name}`}
          />
        ))}
      </DropzoneFiles>
    </div>
  )
}

export function InSheet() {
  const [open, setOpen] = useState(false)
  const { uploads, add, remove } = useUploads(CHAPTER, open)
  const done = uploads.filter(isDone).length
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger variant="raised">Add pages</SheetTrigger>
      <SheetPopup>
        <SheetTitle>Pages of chapter 12</SheetTitle>
        <SheetDescription>
          {done} of {uploads.length} are uploaded
        </SheetDescription>
        <Dropzone
          title="Drop pages here"
          description="PNG, JPG or WebP, up to 10 MB"
          browseLabel="Choose files"
          dropLabel={release}
          addedLabel={added}
          rejectionLabel={explain}
          accept={PICTURES}
          maxSize={MOST}
          onFiles={add}
        />
        <SheetBody aria-label="Added pages">
          <DropzoneFiles aria-label="Pages">
            {uploads.map((upload) => (
              <DropzoneFile
                key={upload.id}
                name={upload.name}
                preview={upload.preview}
                detail={detailOf(upload)}
                progress={upload.sent / upload.bytes}
                done={isDone(upload)}
                onRemove={() => remove(upload.id)}
                removeLabel={`Remove ${upload.name}`}
              />
            ))}
          </DropzoneFiles>
        </SheetBody>
        <SheetActions>
          <SheetClose>Cancel</SheetClose>
          <SheetClose variant="solid">Add</SheetClose>
        </SheetActions>
      </SheetPopup>
    </Sheet>
  )
}

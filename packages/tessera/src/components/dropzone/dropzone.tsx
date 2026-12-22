'use client'

import ArrowUp from 'lucide-react/icons/arrow-up'
import Check from 'lucide-react/icons/check'
import RotateCw from 'lucide-react/icons/rotate-cw'
import X from 'lucide-react/icons/x'
import { useCallback, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { Choices } from '../../theme/theme'
import { Button } from '../button/button'
import { Progress } from '../progress/progress'
import { driveCurtain, driveList, driveZone, focusNeighbour, type FileDrag } from './dropzone-drive'
import { kindNames, mayBeAccepted, sortFiles, splitName, type FileLimits, type FileRejection } from './dropzone-files'

export type { FileProblem, FileRejection } from './dropzone-files'

// ── Types ─────────────────────────────────────────────────────────────────────

export const DROPZONE_VARIANTS = ['area', 'row'] as const

export type DropzoneVariant = (typeof DROPZONE_VARIANTS)[number]

export type DropzoneProps = {
  readonly title: ReactNode
  readonly browseLabel: string
  readonly dropLabel: (count: number, fits: boolean) => string
  readonly rejectionLabel: (rejections: readonly FileRejection[]) => string
  readonly onFiles: (files: readonly File[]) => void
  readonly onReject?: (rejections: readonly FileRejection[]) => void
  readonly description?: ReactNode
  readonly accept?: string
  readonly maxSize?: number
  readonly maxFiles?: number
  readonly variant?: DropzoneVariant
  readonly dashed?: boolean
  readonly page?: boolean
  readonly disabled?: boolean
  readonly size?: Choices['size']
}

export type DropzoneFilesProps = {
  readonly 'aria-label': string
  readonly layout?: 'list' | 'grid'
  readonly size?: Choices['size']
  readonly children: ReactNode
}

type Again = { readonly onRetry: () => void; readonly retryLabel: string } | { readonly onRetry?: undefined; readonly retryLabel?: undefined }

type Gone = { readonly onRemove: () => void; readonly removeLabel: string } | { readonly onRemove?: undefined; readonly removeLabel?: undefined }

export type DropzoneFileProps = Again &
  Gone & {
    readonly name: string
    readonly detail?: ReactNode
    readonly preview?: string | undefined
    readonly progress?: number | undefined
    readonly done?: boolean
    readonly failed?: boolean
  }

type Drag = { readonly count: number; readonly fits: boolean }

const NOTHING: Drag = { count: 1, fits: true }
const HUNDRED = 100
const percent = (share: number): string => `${Math.round(share * HUNDRED)}%`

// ── Sheets ────────────────────────────────────────────────────────────────────

function Sheets({ kinds }: { readonly kinds: readonly string[] }) {
  return (
    <span data-slot="sheets" aria-hidden="true">
      <span data-slot="sheet" data-side="start">
        <span data-slot="kind">{kinds[0]}</span>
      </span>
      <span data-slot="sheet" data-side="end">
        <span data-slot="kind">{kinds[1]}</span>
      </span>
      <span data-slot="sheet" data-side="front">
        <ArrowUp />
      </span>
    </span>
  )
}

function Words({ children, drag, dropLabel }: { readonly children: ReactNode; readonly drag: Drag; readonly dropLabel: DropzoneProps['dropLabel'] }) {
  return (
    <span data-slot="words" data-recipe="text" data-variant="label">
      <span data-slot="rest">{children}</span>
      <span data-slot="ready" aria-hidden="true">
        {dropLabel(drag.count, drag.fits)}
      </span>
    </span>
  )
}

// ── Zone ──────────────────────────────────────────────────────────────────────

export function Dropzone({
  title,
  browseLabel,
  dropLabel,
  rejectionLabel,
  onFiles,
  onReject,
  description,
  accept,
  maxSize,
  maxFiles,
  variant,
  dashed,
  page,
  disabled,
  size,
}: DropzoneProps) {
  const [over, setOver] = useState(false)
  const [drag, setDrag] = useState(NOTHING)
  const [rejected, setRejected] = useState<readonly FileRejection[]>([])
  const input = useRef<HTMLInputElement>(null)
  const note = useId()
  const wholePage = page === true
  const limits: FileLimits = { accept, maxSize, maxFiles }
  const state = over ? (drag.fits ? 'fits' : 'wrong') : undefined
  const kinds = kindNames(accept)

  const take = (files: readonly File[]): void => {
    const sorted = sortFiles(files, limits)
    setRejected(sorted.rejected)
    if (sorted.accepted.length > 0) onFiles(sorted.accepted)
    if (sorted.rejected.length > 0) onReject?.(sorted.rejected)
  }
  const show = (next: FileDrag | null): void => {
    setOver(next !== null)
    if (next) setDrag({ count: next.count, fits: mayBeAccepted(next.types, accept) })
  }
  const latest = useRef({ take, show })

  useLayoutEffect(() => {
    latest.current = { take, show }
  })

  const drive = useCallback(
    (zone: HTMLDivElement | null) => {
      if (!zone) return
      return driveZone(
        zone,
        disabled
          ? null
          : {
              page: wholePage,
              over: (next) => latest.current.show(next),
              take: (files) => latest.current.take(files),
              open: () => input.current?.click(),
            },
      )
    },
    [wholePage, disabled],
  )

  return (
    <div
      ref={drive}
      data-component="dropzone"
      data-recipe="dropzone"
      data-variant={variant ?? 'area'}
      data-line={dashed ? 'dashed' : undefined}
      data-over={wholePage ? undefined : state}
      data-disabled={disabled ? '' : undefined}
      data-surface=""
      data-inset="card"
      data-size={size}
    >
      <Sheets kinds={kinds} />
      <div data-slot="text">
        <Words drag={drag} dropLabel={dropLabel}>
          {title}
        </Words>
        {rejected.length > 0 ? (
          <span id={note} role="alert" data-slot="note" data-recipe="text" data-variant="error">
            {rejectionLabel(rejected)}
          </span>
        ) : (
          description != null && (
            <span id={note} data-slot="note" data-recipe="text" data-variant="description">
              {description}
            </span>
          )
        )}
      </div>
      <Button variant="raised" disabled={disabled ?? false} aria-describedby={rejected.length > 0 || description != null ? note : undefined} onClick={() => input.current?.click()} data-slot="browse">
        {browseLabel}
      </Button>
      <input
        ref={input}
        type="file"
        hidden
        tabIndex={-1}
        aria-hidden="true"
        accept={accept}
        multiple={maxFiles !== 1}
        onChange={({ currentTarget }) => {
          take(Array.from(currentTarget.files ?? []))
          currentTarget.value = ''
        }}
      />
      {wholePage &&
        over &&
        createPortal(
          <div ref={driveCurtain} data-dropzone="curtain" data-over={state} aria-hidden="true">
            <div data-slot="card" data-surface="" data-inset="dialog">
              <Sheets kinds={kinds} />
              <Words drag={drag} dropLabel={dropLabel}>
                {title}
              </Words>
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}

// ── Files ─────────────────────────────────────────────────────────────────────

export function DropzoneFiles({ layout, size, ...props }: DropzoneFilesProps) {
  return <ul {...props} ref={driveList} data-component="dropzone" data-dropzone="files" data-layout={layout ?? 'list'} data-size={size} />
}

export function DropzoneFile({ name, detail, preview, progress, done, failed, onRetry, retryLabel, onRemove, removeLabel }: DropzoneFileProps) {
  const id = useId()
  const [broken, setBroken] = useState<string>()
  const { start, end, extension } = splitName(name)
  return (
    <li data-slot="file" data-failed={failed ? '' : undefined}>
      <span data-slot="thumb" aria-hidden="true">
        {preview === undefined || preview === broken ? (
          <span data-slot="kind">{extension.toUpperCase()}</span>
        ) : (
          <img src={preview} alt="" decoding="async" draggable={false} data-slot="picture" onError={() => setBroken(preview)} />
        )}
      </span>
      <span data-slot="lines">
        <span id={id} title={name} data-slot="name">
          {start !== '' && <span data-slot="start">{start}</span>}
          <span data-slot="end">{end}</span>
          {done && (
            <span data-slot="mark" aria-hidden="true">
              <Check />
            </span>
          )}
        </span>
        <span data-slot="state">
          {progress !== undefined && !done && <Progress aria-labelledby={id} value={progress} max={1} format={percent} size="xs" {...(failed && { tone: 'danger' as const })} />}
          {detail != null && <span data-slot="detail">{detail}</span>}
        </span>
      </span>
      {(onRetry || onRemove) && (
        <span data-slot="tools">
          {onRetry && <Button size="sm" icon={<RotateCw />} aria-label={retryLabel} onClick={onRetry} />}
          {onRemove && (
            <Button
              size="sm"
              icon={<X />}
              aria-label={removeLabel}
              data-slot="remove"
              onClick={({ currentTarget }) => {
                focusNeighbour(currentTarget)
                onRemove()
              }}
            />
          )}
        </span>
      )}
    </li>
  )
}

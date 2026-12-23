'use client'

import { useEffect, useRef } from 'react'
import { keepInView } from '../../behavior/keep-in-view'
import { readPillar } from '../../behavior/pillar'
import { createFolder } from '../../behavior/sliding/folder'
import { followHighlight, type HighlightPace } from '../../behavior/sliding/highlight'
import { createSlices } from '../../behavior/sliding/slices'

export const PILL_LOOKS = ['hover', 'chosen', 'raised', 'full', 'knob', 'folder', 'line'] as const

export type PillProps = { readonly look: (typeof PILL_LOOKS)[number]; readonly tone?: 'danger' | undefined }

function readPace(element: Element): HighlightPace {
  return {
    lead: readPillar(element, '--ts-motion-lead'),
    trail: readPillar(element, '--ts-motion-trail'),
    move: readPillar(element, '--ts-motion-move'),
    out: readPillar(element, '--ts-motion-out'),
    curve: getComputedStyle(element).getPropertyValue('--ts-motion-fade'),
  }
}

function bringIntoView(thing: Element, host: HTMLElement): void {
  keepInView(host, thing, readPillar(host, '--ts-fit-side'))
}

function bringTabIntoView(thing: Element, host: HTMLElement): void {
  const room = host.offsetWidth - (host.parentElement?.offsetWidth ?? 0)
  keepInView(host, thing, room / 2 + readPillar(host, '--ts-size-cell'))
}

function drawAs(look: PillProps['look'], pill: HTMLElement, host: HTMLElement | null) {
  if (host && look === 'folder') return createFolder(pill, host)
  return { drawing: host && look === 'line' ? createSlices(pill, host) : undefined, stop: undefined }
}

export function Pill({ look, tone }: PillProps) {
  const pill = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = pill.current
    if (!element) return undefined
    const drawn = drawAs(look, element, element.parentElement)
    const stop = followHighlight(element, {
      follows: look === 'hover' ? 'lit' : 'chosen',
      marksCovered: look === 'full',
      drawing: drawn.drawing,
      readPace: () => readPace(element),
      onMark: look === 'hover' ? undefined : look === 'folder' ? bringTabIntoView : bringIntoView,
    })
    return () => {
      stop()
      drawn.stop?.()
    }
  }, [look])

  return (
    <span ref={pill} data-block="pill" data-look={look} data-tone={tone} aria-hidden="true">
      {look === 'folder' ? <Folder /> : look === 'line' ? <Slices /> : <Plate />}
    </span>
  )
}

function Plate() {
  return (
    <span data-part="frame">
      <span data-part="fill" />
    </span>
  )
}

function Slices() {
  return (
    <>
      <span data-part="body" />
      <span data-part="capLeft" />
      <span data-part="capRight" />
    </>
  )
}

function Folder() {
  return (
    <>
      <span data-part="cornerLeft" />
      <span data-part="cornerRight" />
      <span data-part="plugLeft" />
      <span data-part="plugRight" />
      <Slices />
      <span data-part="gapLeft">
        <span data-part="foot" />
      </span>
      <span data-part="gapRight">
        <span data-part="foot" />
      </span>
      <span data-part="bridge" />
    </>
  )
}

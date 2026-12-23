'use client'

import { useEffect, useRef } from 'react'
import { keepInView } from '../../behavior/keep-in-view'
import { readPillar } from '../../behavior/pillar'
import { followHighlight, type HighlightPace } from '../../behavior/sliding/highlight'

export const PILL_LOOKS = ['hover', 'chosen', 'raised', 'full', 'knob'] as const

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

export function Pill({ look, tone }: PillProps) {
  const pill = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = pill.current
    if (!element) return undefined
    return followHighlight(element, {
      follows: look === 'hover' ? 'lit' : 'chosen',
      marksCovered: look === 'full',
      readPace: () => readPace(element),
      onMark: look === 'hover' ? undefined : bringIntoView,
    })
  }, [look])

  return (
    <span ref={pill} data-block="pill" data-look={look} data-tone={tone} aria-hidden="true">
      <span data-part="frame">
        <span data-part="fill" />
      </span>
    </span>
  )
}

'use client'

import type { KeyboardEvent, Ref } from 'react'
import { listSteps, toShare } from '../../behavior/range'
import type { Held } from '../../behavior/slide/hold-grip'
import { moveGrip, valueByKey } from '../../behavior/slide/way'
import { Bar } from '../../blocks/bar/bar'
import { flag } from '../../blocks/cell/native'
import { ring } from '../../blocks/ring/ring'
import type { SliderLimits, SliderNames } from './slider-values'

export type SliderPartProps = {
  readonly label: string
  readonly names: SliderNames
  readonly limits: SliderLimits
  readonly values: readonly number[]
  readonly words: readonly string[]
  readonly isOff: boolean
  readonly onWrite: (values: readonly number[]) => void
}

type SliderTrackProps = SliderPartProps & {
  readonly ref: Ref<HTMLDivElement> | undefined
  readonly held: Held | undefined
  readonly dots: boolean | undefined
  readonly isInvalid: boolean
  readonly describedBy: string | undefined
}

export function SliderTrack({ ref, label, names, limits, values, words, isOff, held, dots, isInvalid, describedBy, onWrite }: SliderTrackProps) {
  const [low = 0, high = 0] = values.map((value, grip) => (held?.grip === grip ? held.share : toShare(value, limits)))
  const off = isOff ? true : undefined
  const states = { 'data-held': flag(held !== undefined), 'data-invalid': flag(isInvalid), 'aria-disabled': off }
  const stops = dots ? listSteps(limits).map((step) => toShare(step, limits)) : undefined
  const track = { look: 'well', dots: stops, ...states } as const

  const answerKey = (event: KeyboardEvent<HTMLElement>, grip: number): void => {
    const isMirrored = getComputedStyle(event.currentTarget).direction === 'rtl'
    const next = isOff ? undefined : valueByKey(event, isMirrored, values[grip] ?? limits.min, limits)
    if (next === undefined) return
    event.preventDefault()
    onWrite(moveGrip(values, grip, next))
  }
  const describe = (grip: number) => ({
    role: 'slider',
    tabIndex: isOff ? -1 : 0,
    'aria-label': names?.[grip] ?? label,
    'aria-valuemin': values[grip - 1] ?? limits.min,
    'aria-valuemax': values[grip + 1] ?? limits.max,
    'aria-valuenow': values[grip],
    'aria-valuetext': words[grip],
    'aria-describedby': describedBy,
    'aria-invalid': isInvalid ? true : undefined,
    'aria-disabled': off,
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => answerKey(event, grip),
  })

  if (!names) return <Bar ref={ref} {...ring('around')} {...track} {...describe(0)} to={low} />
  return (
    <Bar
      {...track}
      role="group"
      tabIndex={isOff ? undefined : -1}
      aria-label={label}
      from={low}
      to={high}
      gripStart={<span ref={ref} {...ring('inside')} {...describe(0)} />}
      grip={<span {...ring('inside')} {...describe(1)} />}
    />
  )
}

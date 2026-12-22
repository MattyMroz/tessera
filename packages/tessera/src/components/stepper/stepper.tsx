'use client'

import Check from 'lucide-react/icons/check'
import { useId, useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { watchPresses } from '../../behavior/press'
import { composeRefs } from '../../parts/compose-refs'
import type { Tone } from '../../parts/tone'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import { isLong, shownStep, stateOf, type StepState } from './stepper-values'

export { STEP_STATES, type StepState } from './stepper-values'

// ── Types ─────────────────────────────────────────────────────────────────────

export const STEPPER_VARIANTS = ['marks', 'bars'] as const

export type StepperVariant = (typeof STEPPER_VARIANTS)[number]

export type StepperStep = {
  readonly label: ReactNode
  readonly description?: ReactNode
  readonly icon?: ReactNode
  readonly failed?: boolean
}

type Shape =
  | { readonly variant?: 'marks'; readonly orientation?: 'horizontal' | 'vertical' }
  | { readonly variant: 'bars'; readonly orientation?: 'horizontal' }

export type StepperProps = Unstyled<ComponentProps<'div'>, 'children' | 'aria-label' | 'role' | 'ref'> &
  Shape & {
    readonly 'aria-label': string
    readonly steps: readonly StepperStep[]
    readonly value: number
    readonly reached?: number
    readonly onValueChange?: (value: number) => void
    readonly stateLabels: Readonly<Record<StepState, string>>
    readonly countLabel: (at: number, count: number) => string
    readonly size?: Choices['size']
    readonly sliding?: Choices['sliding']
  }

type StepProps = {
  readonly step: StepperStep
  readonly at: number
  readonly state: StepState
  readonly stateLabel: string
  readonly current: boolean
  readonly passed: boolean
  readonly onOpen: (() => void) | undefined
  readonly onPoint: (mark: Element | null) => void
}

export type TimelineProps = Unstyled<ComponentProps<'ol'>, 'children'> & { readonly size?: Choices['size']; readonly children: ReactNode }

export type TimelineItemProps = {
  readonly title: ReactNode
  readonly description?: ReactNode
  readonly time?: ReactNode
  readonly dateTime?: string
  readonly icon?: ReactNode
  readonly media?: ReactNode
  readonly tone?: Tone
}

const MARK = "[data-slot='mark']"
const CURRENT = `[data-slot='step'][data-state='current'] ${MARK}`

// ── Steps ─────────────────────────────────────────────────────────────────────

function Step({ step, at, state, stateLabel, current, passed, onOpen, onPoint }: StepProps) {
  const id = useId()
  const mark = useRef<HTMLSpanElement>(null)
  const sign = state === 'error' ? '!' : (step.icon ?? at)
  return (
    <li aria-current={current ? 'step' : undefined} data-slot="step" data-state={state} data-passed={passed ? '' : undefined}>
      <span data-slot="head">
        <span ref={mark} id={`${id}-state`} role="img" aria-label={stateLabel} data-slot="mark">
          <span data-slot="number">{sign}</span>
          <span data-slot="lit">{sign}</span>
          <span data-slot="check">
            <Check />
          </span>
        </span>
        <span data-slot="line">
          <span data-slot="fill" />
        </span>
      </span>
      <span data-slot="text">
        <span id={`${id}-label`} data-slot="label" data-recipe="text" data-variant="label">
          {step.label}
        </span>
        {step.description != null && (
          <span id={`${id}-description`} data-slot="description" data-recipe="text" data-variant="description">
            {step.description}
          </span>
        )}
      </span>
      {onOpen !== undefined && (
        <button
          ref={watchPresses}
          type="button"
          aria-labelledby={`${id}-label ${id}-state`}
          aria-describedby={step.description == null ? undefined : `${id}-description`}
          onClick={() => {
            onPoint(null)
            onOpen()
          }}
          onPointerEnter={() => onPoint(current ? null : mark.current)}
          onPointerLeave={() => onPoint(null)}
          data-slot="target"
          data-focus="outer"
          data-press=""
        />
      )}
    </li>
  )
}

// ── Stepper ───────────────────────────────────────────────────────────────────

export function Stepper({
  steps,
  value,
  reached,
  onValueChange,
  stateLabels,
  countLabel,
  variant,
  orientation,
  size,
  sliding,
  'aria-label': label,
  ...props
}: StepperProps) {
  const lane = useRef<HTMLDivElement>(null)
  const [pointed, setPointed] = useState<Element | null>(null)
  const axis = orientation === 'vertical' ? 'y' : 'x'
  const active = usePill({ axis, items: MARK })
  const hover = usePill({ axis, items: MARK, follow: true })
  const furthest = Math.max(reached ?? value, value)
  const shown = shownStep(value, steps.length)
  const open = steps[shown]
  const Host = onValueChange === undefined ? 'div' : 'nav'

  useLayoutEffect(() => active.select(lane.current?.querySelector<HTMLElement>(CURRENT) ?? null, null))
  useLayoutEffect(() => hover.select(pointed instanceof HTMLElement ? pointed : null, null), [hover, pointed])

  return (
    <Host
      {...props}
      role={onValueChange === undefined ? 'group' : undefined}
      aria-label={label}
      data-component="stepper"
      data-recipe="stepper"
      data-variant={variant ?? 'marks'}
      data-orientation={orientation ?? 'horizontal'}
      data-long={isLong(steps.length) ? '' : undefined}
      data-size={size}
      data-sliding={sliding}
    >
      <div ref={composeRefs(lane, active.container, hover.container)} data-slot="lane">
        <Pill variant="hover" pill={hover.pill} />
        <Pill variant="solid" pill={active.pill} />
        <ol data-slot="steps">
          {steps.map((step, index) => {
            const state = stateOf(index, value, furthest, step.failed ?? false)
            return (
              <Step
                key={index}
                step={step}
                at={index + 1}
                state={state}
                stateLabel={stateLabels[state]}
                current={index === value}
                passed={index < furthest}
                onOpen={onValueChange !== undefined && index <= furthest ? () => index !== value && onValueChange(index) : undefined}
                onPoint={setPointed}
              />
            )
          })}
        </ol>
      </div>
      {open !== undefined && orientation !== 'vertical' && (
        <div data-slot="summary">
          <span data-slot="count" data-recipe="text" data-variant="value">
            {countLabel(shown + 1, steps.length)}
          </span>
          <span data-slot="label" data-recipe="text" data-variant="label">
            {open.label}
          </span>
          {open.description != null && (
            <span data-slot="description" data-recipe="text" data-variant="description">
              {open.description}
            </span>
          )}
        </div>
      )}
    </Host>
  )
}

// ── Timeline ──────────────────────────────────────────────────────────────────

export function Timeline({ size, children, ...props }: TimelineProps) {
  return (
    <ol {...props} data-component="stepper" data-recipe="stepper" data-variant="timeline" data-orientation="vertical" data-size={size}>
      {children}
    </ol>
  )
}

export function TimelineItem({ title, description, time, dateTime, icon, media, tone }: TimelineItemProps) {
  const kind = media != null ? 'media' : icon != null ? 'icon' : 'dot'
  return (
    <li data-slot="step">
      <span data-slot="head">
        <span data-slot={kind} data-stepper={tone} aria-hidden={kind === 'media' ? undefined : true}>
          {media ?? icon}
        </span>
        <span data-slot="line" />
      </span>
      <div data-slot="text">
        <div data-slot="title">
          <span data-slot="label" data-recipe="text" data-variant="label">
            {title}
          </span>
          {time != null && (
            <time dateTime={dateTime} data-slot="time" data-recipe="text" data-variant="description" data-numeric="">
              {time}
            </time>
          )}
        </div>
        {description != null && (
          <div data-slot="description" data-recipe="text" data-variant="description">
            {description}
          </div>
        )}
      </div>
    </li>
  )
}

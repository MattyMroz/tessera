'use client'

import Check from 'lucide-react/icons/check'
import CircleAlert from 'lucide-react/icons/circle-alert'
import LoaderCircle from 'lucide-react/icons/loader-circle'
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { titleWhenCut } from '../../behavior/title-when-cut'
import { composeRefs } from '../../parts/compose-refs'
import { Button, type ButtonProps } from '../button/button'
import { clockText, watchClock } from './action-button-clock'
import { connectHold } from './action-button-hold'
import { createActionRun, placeOf, type Action, type ActionState } from './action-button-run'

// ── Types ─────────────────────────────────────────────────────────────────────

export type { Action, ActionState } from './action-button-run'

type ActionName =
  | { readonly children: ReactNode; readonly icon?: ReactNode; readonly 'aria-label'?: undefined }
  | { readonly children?: undefined; readonly icon: ReactNode; readonly 'aria-label': string }

export type ActionButtonProps = Omit<ButtonProps, 'children' | 'icon' | 'iconEnd' | 'busy' | 'onClick' | 'href' | 'link' | 'aria-label' | 'aria-disabled'> &
  ActionName & {
    readonly workingLabel: string
    readonly doneLabel: string
    readonly failedLabel: string
    readonly stopLabel?: string
    readonly state?: ActionState
    readonly hold?: boolean
    readonly clock?: boolean
    readonly onAction?: Action
    readonly onFail?: (error: unknown) => void
    readonly onStop?: () => void
  }

type FaceProps = {
  readonly of: ActionState
  readonly shown: ActionState
  readonly icon: ReactNode
  readonly trail?: ReactNode
  readonly children: ReactNode
}

// ── Faces ─────────────────────────────────────────────────────────────────────

function titled(node: HTMLElement | null): (() => void) | undefined {
  return node ? titleWhenCut(node) : undefined
}

function Face({ of, shown, icon, trail, children }: FaceProps) {
  const place = placeOf(of, shown)
  return (
    <span ref={titled} data-slot="face" data-face={of} data-place={place} aria-hidden={place === 'now' ? undefined : true}>
      {icon != null && <span data-slot="icon">{icon}</span>}
      {children != null && <span data-slot="label">{children}</span>}
      {trail}
    </span>
  )
}

function Turning({ stopLabel }: { readonly stopLabel: string | undefined }) {
  return (
    <>
      <span data-slot="turn">
        <LoaderCircle />
      </span>
      {stopLabel !== undefined && (
        <span data-slot="stop" role="img" aria-label={stopLabel}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M10 9h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z" />
          </svg>
        </span>
      )}
    </>
  )
}

function Clock({ running }: { readonly running: boolean }) {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => (running ? watchClock(setSeconds) : undefined), [running])
  return (
    <span data-slot="clock" aria-hidden="true">
      {clockText(seconds)}
    </span>
  )
}

// ── Button ────────────────────────────────────────────────────────────────────

export function ActionButton({
  children,
  icon,
  workingLabel,
  doneLabel,
  failedLabel,
  stopLabel,
  state,
  hold,
  clock,
  variant,
  tone,
  onAction,
  onFail,
  onStop,
  ref,
  'aria-label': name,
  ...button
}: ActionButtonProps) {
  const [own, setOwn] = useState<ActionState>('idle')
  const [run] = useState(() => createActionRun(setOwn))
  const node = useRef<HTMLButtonElement>(null)
  const shown = state ?? own
  const working = shown === 'working'
  const blocked = working && stopLabel === undefined
  const bare = name !== undefined
  const news = shown === 'idle' ? undefined : { working: workingLabel, done: doneLabel, failed: failedLabel }[shown]

  const begin = (): void => {
    if (onAction) run.start(onAction, onFail ?? reportError)
  }
  const press = (event: MouseEvent): void => {
    if (event.detail > 1) return
    if (working) {
      run.stop()
      onStop?.()
    } else if (!hold || event.detail === 0) begin()
  }
  const latest = useRef({ working, begin })

  useEffect(() => {
    latest.current = { working, begin }
  })
  useEffect(() => run.leave, [run])
  useEffect(() => {
    if (!hold || !node.current) return
    return connectHold(node.current, { ready: () => !latest.current.working, onHeld: () => latest.current.begin() })
  }, [hold])

  const faces = (
    <span data-slot="faces">
      <Face of="idle" shown={shown} icon={icon}>
        {children}
      </Face>
      <Face of="working" shown={shown} icon={<Turning stopLabel={stopLabel} />} trail={clock && !bare ? <Clock running={working} /> : undefined}>
        {bare ? undefined : workingLabel}
      </Face>
      <Face
        of="done"
        shown={shown}
        icon={
          <span data-slot="mark">
            <Check />
          </span>
        }
      >
        {bare ? undefined : doneLabel}
      </Face>
      <Face of="failed" shown={shown} icon={<CircleAlert />}>
        {bare ? undefined : failedLabel}
      </Face>
    </span>
  )
  const content = (
    <>
      {faces}
      {hold && (
        <span data-slot="hold" aria-hidden="true">
          <span data-slot="fill">
            <span data-slot="over">{faces}</span>
          </span>
        </span>
      )}
    </>
  )

  return (
    <>
      <Button
        {...button}
        {...(shown === 'failed' ? { tone: 'danger' } : tone ? { tone } : {})}
        {...(name === undefined ? { children: content } : { 'aria-label': working && stopLabel !== undefined ? stopLabel : (news ?? name), icon: content })}
        variant={working && !blocked && variant === 'solid' ? 'raised' : (variant ?? 'ghost')}
        ref={composeRefs(ref, node)}
        onClick={press}
        aria-disabled={blocked || undefined}
        data-component="action-button"
        data-action-button={shown}
        data-lead={bare || icon == null ? undefined : ''}
      />
      <span role="status" data-recipe="action-button" data-slot="status">
        {news}
      </span>
    </>
  )
}

'use client'

import Minus from 'lucide-react/icons/minus'
import Plus from 'lucide-react/icons/plus'
import { useLayoutEffect, useRef, useState, type ComponentProps, type CSSProperties, type KeyboardEvent, type MouseEvent } from 'react'
import type { InstanceValues } from '../../parts/instance'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { Button } from '../button/button'
import { driveCells, holdSteps, type CellsDrive, type HoldOptions } from './level-field-drive'
import { cellsOf, HALF, levelAfterKey, STEPS } from './meter-values'

// ── Types ─────────────────────────────────────────────────────────────────────

type Naming = { readonly 'aria-label': string; readonly 'aria-labelledby'?: undefined } | { readonly 'aria-label'?: undefined; readonly 'aria-labelledby': string }

export type LevelFieldProps = Unstyled<ComponentProps<'div'>, 'children' | 'aria-label' | 'aria-labelledby' | 'role' | 'defaultValue' | 'onChange' | 'ref'> &
  Naming & {
    readonly bars: number
    readonly steps?: number
    readonly value?: number
    readonly defaultValue?: number
    readonly onValueChange?: (value: number) => void
    readonly onValueCommit?: (value: number) => void
    readonly stepLabels: readonly [less: string, more: string]
    readonly format: (value: number) => string
    readonly name?: string
    readonly disabled?: boolean
    readonly size?: Choices['size']
    readonly sliding?: Choices['sliding']
  }

type Latest = HoldOptions & { readonly value: number }

// ── Field ─────────────────────────────────────────────────────────────────────

function clicked(event: MouseEvent, step: () => void): void {
  if (event.detail === 0) step()
}

export function LevelField({
  bars,
  steps,
  value,
  defaultValue,
  onValueChange,
  onValueCommit,
  stepLabels,
  format,
  name,
  disabled,
  size,
  sliding,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...props
}: LevelFieldProps) {
  const root = useRef<HTMLDivElement>(null)
  const lane = useRef<HTMLSpanElement>(null)
  const drive = useRef<CellsDrive | null>(null)
  const committed = useRef<number | null>(null)
  const [own, setOwn] = useState(defaultValue ?? 0)
  const per = steps ?? STEPS
  const max = bars * per
  const current = Math.min(max, Math.max(0, value ?? own))
  const cells = cellsOf(current, per)
  const last = cells.length - 1

  const change = (next: number): boolean => {
    const inside = Math.min(max, Math.max(0, next))
    if (disabled || inside === current) return false
    setOwn(inside)
    onValueChange?.(inside)
    return true
  }
  const step = (way: number): boolean => change(current + way)
  const settle = (): void => {
    if (committed.current !== null && committed.current !== current) onValueCommit?.(current)
    committed.current = current
  }
  const latest = useRef<Latest>({ value: current, step, settle })

  useLayoutEffect(() => {
    latest.current = { value: current, step, settle }
  })

  useLayoutEffect(() => {
    if (!root.current || !lane.current) return
    committed.current = latest.current.value
    const connected = driveCells(lane.current)
    const release = holdSteps(root.current, { step: (way) => latest.current.step(way), settle: () => latest.current.settle() })
    drive.current = connected
    return () => {
      connected.disconnect()
      release()
    }
  }, [])

  useLayoutEffect(() => drive.current?.show(), [current])

  const commit = (next: number): void => {
    if (!change(next)) return
    committed.current = next
    onValueCommit?.(next)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLSpanElement>): void => {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const next = levelAfterKey(event.key, current, per, max, event.currentTarget.matches(':dir(rtl)'))
    if (next === undefined) return
    event.preventDefault()
    commit(next)
  }

  return (
    <div {...props} ref={root} data-component="meter" data-recipe="meter" data-variant="level" data-size={size} data-sliding={sliding}>
      {name !== undefined && <input type="hidden" name={name} value={current} disabled={disabled} />}
      <Button
        variant="soft"
        icon={<Minus />}
        aria-label={stepLabels[0]}
        aria-disabled={disabled || current === 0}
        tabIndex={-1}
        onClick={(event) => clicked(event, () => commit(current - 1))}
        data-step={-1}
      />
      <span
        ref={lane}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-labelledby={labelledBy}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={current}
        aria-valuetext={format(current)}
        aria-disabled={disabled ? true : undefined}
        onKeyDown={onKeyDown}
        data-slot="lane"
        data-focus="outer"
      >
        {cells.map((level, index) => (
          <span
            key={index}
            data-slot="cell"
            data-full={index < last ? '' : undefined}
            style={{ '--ts-i-value': level, '--ts-i-start': HALF } satisfies InstanceValues as CSSProperties}
          >
            <span data-slot="frame">
              <span data-slot="fill">
                <span data-slot="bar" />
              </span>
            </span>
          </span>
        ))}
      </span>
      <Button
        variant="soft"
        icon={<Plus />}
        aria-label={stepLabels[1]}
        aria-disabled={disabled || current === max}
        tabIndex={-1}
        onClick={(event) => clicked(event, () => commit(current + 1))}
        data-step={1}
      />
    </div>
  )
}

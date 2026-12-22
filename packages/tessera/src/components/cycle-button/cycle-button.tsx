'use client'

import { useState, type ComponentProps, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'
import type { InstanceValues } from '../../parts/instance'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { Button, type ButtonVariant } from '../button/button'
import { Tooltip } from '../tooltip/tooltip'
import { facesOf, placeOf, rest, turnedTo, type Drum, type Way } from './cycle-button-drum'

// ── Types ─────────────────────────────────────────────────────────────────────

export type CycleMode = { readonly value: string; readonly label: string; readonly icon?: ReactNode }

type Modes<M extends CycleMode> = readonly [M, M, M?, M?]

type Look =
  | { readonly modes: Modes<CycleMode>; readonly iconOnly?: false; readonly dots?: boolean }
  | { readonly modes: Modes<CycleMode & { readonly icon: ReactNode }>; readonly iconOnly: true; readonly dots?: undefined }

export type CycleButtonProps = Look &
  Unstyled<ComponentProps<'button'>, 'children' | 'value' | 'defaultValue' | 'aria-label' | 'type'> & {
    readonly 'aria-label': string
    readonly value?: string
    readonly defaultValue?: string
    readonly onValueChange?: (value: string) => void
    readonly variant?: ButtonVariant
    readonly size?: Choices['size']
  }

const WAYS: Readonly<Record<string, Way>> = { ArrowDown: 1, ArrowUp: -1 }

// ── Button ────────────────────────────────────────────────────────────────────

function listOf(modes: readonly (CycleMode | undefined)[]): readonly CycleMode[] {
  return modes.filter((mode) => mode !== undefined)
}

export function CycleButton({
  modes,
  value,
  defaultValue,
  onValueChange,
  variant,
  size,
  iconOnly,
  dots,
  'aria-label': name,
  onClick,
  onKeyDown,
  ...button
}: CycleButtonProps) {
  const all = listOf(modes)
  const faces = facesOf(all)
  const [own, setOwn] = useState(defaultValue)
  const [news, setNews] = useState('')
  const at = Math.max(
    0,
    all.findIndex((mode) => mode.value === (value ?? own)),
  )
  const [drum, setDrum] = useState<Drum>({ turn: at, way: 1 })
  if (rest(drum.turn, all.length) !== at) setDrum(turnedTo(drum, at, all.length))

  const step = (way: Way): void => {
    const next = all[rest(at + way, all.length)]
    if (!next) return
    setDrum({ turn: drum.turn + way, way })
    setOwn(next.value)
    setNews(next.label)
    onValueChange?.(next.value)
  }

  const press = (event: MouseEvent<HTMLButtonElement>): void => {
    onClick?.(event)
    if (!event.defaultPrevented) step(1)
  }

  const keys = (event: KeyboardEvent<HTMLButtonElement>): void => {
    onKeyDown?.(event)
    const way = Object.hasOwn(WAYS, event.key) ? WAYS[event.key] : undefined
    if (way === undefined || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
    event.preventDefault()
    step(way)
  }

  const label = `${name}: ${all[at]?.label}`
  const shown = (
    <span data-slot="drum" aria-hidden="true">
      {faces.map((mode, index) => (
        <span key={index} data-slot="face" data-place={placeOf(index, drum, faces.length)}>
          {mode.icon != null && <span data-slot="icon">{mode.icon}</span>}
          {!iconOnly && <span data-slot="label">{mode.label}</span>}
        </span>
      ))}
    </span>
  )
  const look = {
    ...button,
    variant: variant ?? 'soft',
    ...(size ? { size } : {}),
    hug: true,
    'aria-label': label,
    onClick: press,
    onKeyDown: keys,
    'data-component': 'cycle-button',
    'data-cycle-button': '',
  } as const

  return (
    <>
      {iconOnly ? (
        <Tooltip content={label}>
          <Button {...look} icon={shown} />
        </Tooltip>
      ) : (
        <Button {...look} data-lead={all.some(({ icon }) => icon != null) ? '' : undefined} data-dots={dots === false ? undefined : ''}>
          {shown}
          {dots !== false && (
            <span data-slot="dots" aria-hidden="true">
              {all.map((mode) => (
                <span key={mode.value} data-slot="dot" />
              ))}
              <span data-slot="now" style={{ '--ts-i-value': at } satisfies InstanceValues as CSSProperties} />
            </span>
          )}
        </Button>
      )}
      <span role="status" data-recipe="cycle-button" data-slot="status">
        {news}
      </span>
    </>
  )
}

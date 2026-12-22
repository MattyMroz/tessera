'use client'

import { PasswordFieldPreview as BasePasswordField } from '@base-ui/react/password-field'
import ArrowBigUpDash from 'lucide-react/icons/arrow-big-up-dash'
import EyeIcon from 'lucide-react/icons/eye'
import EyeOffIcon from 'lucide-react/icons/eye-off'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { followDrags } from '../../behavior/drag'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { Input } from '../input/input'
import { FieldButton, FieldCap, keepFocus } from '../search-field/field-button'

// ── Types ─────────────────────────────────────────────────────────────────────

export const PASSWORD_FIELD_VARIANTS = ['eye', 'word', 'hold'] as const

export type PasswordFieldVariant = (typeof PASSWORD_FIELD_VARIANTS)[number]

type Look =
  | { readonly variant?: 'eye' | 'hold'; readonly showLabel: string; readonly hideLabel?: undefined }
  | { readonly variant: 'word'; readonly showLabel: string; readonly hideLabel: string }

type InputProps = Unstyled<BasePasswordField.Input.Props, 'size' | 'value' | 'defaultValue' | 'onValueChange' | 'children'>

type KeyEvent = Parameters<NonNullable<InputProps['onKeyDown']>>[0]

type PressEvent = Parameters<NonNullable<InputProps['onMouseDown']>>[0]

export type PasswordFieldProps = InputProps &
  Look & {
    readonly value?: string
    readonly defaultValue?: string
    readonly onValueChange?: (value: string) => void
    readonly capsLockLabel: string
    readonly revealed?: boolean
    readonly defaultRevealed?: boolean
    readonly onRevealedChange?: (revealed: boolean) => void
    readonly start?: ReactNode
    readonly disabled?: boolean
    readonly size?: Choices['size']
  }

type HoldProps = { readonly label: string; readonly revealed: boolean; readonly disabled: boolean | undefined; readonly onReveal: (revealed: boolean) => void }

const CAPS_LOCK = 'CapsLock'
const HOLDING_KEYS: ReadonlySet<string> = new Set([' ', 'Enter'])

// ── Parts ─────────────────────────────────────────────────────────────────────

function Eyes() {
  return (
    <>
      <EyeIcon />
      <EyeOffIcon />
    </>
  )
}

function Words({ show, hide }: { readonly show: string; readonly hide: string }) {
  return (
    <span data-password-field="words">
      <span data-slot="show">{show}</span>
      <span data-slot="hide">{hide}</span>
    </span>
  )
}

function Hold({ label, revealed, disabled, onReveal }: HoldProps) {
  const button = useRef<HTMLButtonElement>(null)
  const latest = useRef(onReveal)
  const byKey = useRef(false)

  useLayoutEffect(() => {
    latest.current = onReveal
  })

  useLayoutEffect(() => {
    if (!button.current) return
    return followDrags(button.current, () => {
      latest.current(true)
      return { move: () => undefined, end: () => latest.current(false) }
    })
  }, [])

  return (
    <FieldButton
      ref={button}
      aria-label={label}
      aria-pressed={revealed}
      icon={<Eyes />}
      disabled={disabled}
      onMouseDown={keepFocus}
      onKeyDown={(event) => {
        if (!HOLDING_KEYS.has(event.key) || event.repeat) return
        byKey.current = true
        onReveal(true)
      }}
      onKeyUp={(event) => {
        if (HOLDING_KEYS.has(event.key)) onReveal(false)
      }}
      onBlur={() => {
        if (revealed) onReveal(false)
      }}
      onClick={(event) => {
        if (event.detail === 0 && !byKey.current) onReveal(!revealed)
        byKey.current = false
      }}
      onContextMenu={(event) => {
        if (revealed) event.preventDefault()
      }}
      data-password-field="eye"
      data-hold=""
    />
  )
}

// ── Field ─────────────────────────────────────────────────────────────────────

export function PasswordField({
  variant,
  showLabel,
  hideLabel,
  capsLockLabel,
  value,
  defaultValue,
  onValueChange,
  revealed,
  defaultRevealed,
  onRevealedChange,
  start,
  disabled,
  size,
  onKeyDown,
  onKeyUp,
  onMouseDown,
  ...props
}: PasswordFieldProps) {
  const [own, setOwn] = useState(defaultRevealed ?? false)
  const [capital, setCapital] = useState(false)
  const shown = revealed ?? own

  const reveal = (next: boolean): void => {
    setOwn(next)
    onRevealedChange?.(next)
  }
  const watch = (event: KeyEvent | PressEvent): void => setCapital(event.getModifierState(CAPS_LOCK))

  const toggle =
    hideLabel === undefined ? (
      <BasePasswordField.Toggle render={<FieldButton aria-label={showLabel} icon={<Eyes />} data-password-field="eye" />} />
    ) : (
      <BasePasswordField.Toggle
        aria-pressed={undefined}
        render={
          <FieldButton data-password-field="word" data-revealed={shown ? '' : undefined}>
            <Words show={showLabel} hide={hideLabel} />
          </FieldButton>
        }
      />
    )

  return (
    <BasePasswordField.Root revealed={shown} onRevealedChange={(next) => reveal(next)} {...(disabled === undefined ? {} : { disabled })}>
      <BasePasswordField.Input
        {...props}
        {...(value === undefined ? { defaultValue } : { value })}
        {...(onValueChange ? { onValueChange: (next: string) => onValueChange(next) } : {})}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          watch(event)
        }}
        onKeyUp={(event) => {
          onKeyUp?.(event)
          watch(event)
        }}
        onMouseDown={(event) => {
          onMouseDown?.(event)
          watch(event)
        }}
        data-password-field="input"
        render={
          <Input
            {...(size ? { size } : {})}
            start={start}
            end={
              <>
                <span role="status" data-password-field="spoken">
                  {capital && capsLockLabel}
                </span>
                <FieldCap title={capsLockLabel} aria-hidden="true" data-password-field="caps" data-on={capital ? '' : undefined}>
                  <ArrowBigUpDash />
                </FieldCap>
                {variant === 'hold' ? <Hold label={showLabel} revealed={shown} disabled={disabled} onReveal={reveal} /> : toggle}
              </>
            }
          />
        }
      />
    </BasePasswordField.Root>
  )
}

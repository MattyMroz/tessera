'use client'

import { Field as BaseField } from '@base-ui/react/field'
import X from 'lucide-react/icons/x'
import { useId, useRef, useState, type ComponentProps, type FocusEvent, type KeyboardEvent, type MouseEvent } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { FieldButton, FieldCap, keepFocus } from '../search-field/field-button'
import { StatusDot } from '../status-dot/status-dot'
import { capOf, capsOf, heldBy, partsOf, portableShortcut, shortcutOf, spokenKeys, type CapNames } from './shortcut-field-keys'
import { useApple } from './shortcut-field-listen'
import { pop } from './shortcut-field-pop'

export type { CapNames } from './shortcut-field-keys'
export { useShortcut } from './shortcut-field-listen'

// ── Types ─────────────────────────────────────────────────────────────────────

export const SHORTCUT_FIELD_VARIANTS = ['field', 'inline'] as const

export type ShortcutFieldVariant = (typeof SHORTCUT_FIELD_VARIANTS)[number]

export const SHORTCUT_FIELD_CAPS = ['apart', 'joined'] as const

export type ShortcutFieldCaps = (typeof SHORTCUT_FIELD_CAPS)[number]

type ControlProps = Pick<Unstyled<BaseField.Control.Props>, 'id' | 'name' | 'required' | 'disabled' | 'aria-label' | 'aria-labelledby' | 'aria-describedby' | 'aria-invalid'>

type Look = { readonly variant?: 'field'; readonly clearLabel: string } | { readonly variant: 'inline'; readonly clearLabel?: undefined }

export type ShortcutFieldProps = ControlProps &
  Look & {
    readonly value?: string
    readonly defaultValue?: string
    readonly onValueChange?: (shortcut: string) => void
    readonly placeholder: string
    readonly recordingLabel: string
    readonly keyNames?: CapNames
    readonly caps?: ShortcutFieldCaps
    readonly size?: Choices['size']
  }

type RecorderProps = Pick<ShortcutFieldProps, 'placeholder' | 'recordingLabel' | 'clearLabel' | 'keyNames' | 'caps'> & {
  readonly input: Unstyled<ComponentProps<'input'>>
  readonly disabled: boolean
  readonly shortcut: string
  readonly onRecord: (shortcut: string) => void
}

const CLEARING: ReadonlySet<string> = new Set(['Backspace', 'Delete'])

// ── Caps ──────────────────────────────────────────────────────────────────────

export function useShortcutCaps(shortcut: string, keyNames?: CapNames): string[] {
  return capsOf(shortcut, useApple(), keyNames)
}

function Caps({ parts, joined, fresh, apple, names }: { readonly parts: readonly string[]; readonly joined: boolean; readonly fresh: boolean; readonly apple: boolean; readonly names: CapNames | undefined }) {
  const labels = parts.map((part) => capOf(part, apple, names))
  if (joined)
    return apple ? (
      <FieldCap aria-hidden="true" data-slot="cap">
        {labels.join('')}
      </FieldCap>
    ) : (
      <FieldCap aria-hidden="true" keys={labels} data-slot="cap" />
    )
  return parts.map((part, index) => (
    <FieldCap key={part} ref={fresh ? pop : undefined} aria-hidden="true" data-slot="cap">
      {labels[index]}
    </FieldCap>
  ))
}

// ── Recorder ──────────────────────────────────────────────────────────────────

function Recorder({ input, disabled, shortcut, placeholder, recordingLabel, clearLabel, keyNames, caps, onRecord }: RecorderProps) {
  const { ref, id, onFocus, onBlur, 'aria-label': label, 'aria-labelledby': labelledBy, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...wired } = input
  const valueId = useId()
  const button = useRef<HTMLButtonElement>(null)
  const proxy = useRef<HTMLInputElement>(null)
  const swallowed = useRef(false)
  const [held, setHeld] = useState<readonly string[] | null>(null)
  const [used, setUsed] = useState(false)
  const apple = useApple()
  const recording = held !== null
  const parts = held ?? partsOf(shortcut, apple)
  const spoken = shortcut === '' ? placeholder : spokenKeys(shortcut, apple, keyNames)

  const stop = (): void => setHeld(null)

  const record = (next: string): void => {
    swallowed.current = true
    stop()
    onRecord(next)
  }

  const toggle = (event: MouseEvent<HTMLButtonElement>): void => {
    event.currentTarget.focus()
    setUsed(true)
    setHeld(recording ? null : [])
  }

  const press = (event: KeyboardEvent<HTMLButtonElement>): void => {
    const free = !event.ctrlKey && !event.altKey && !event.metaKey
    const clears = free && !event.shiftKey && CLEARING.has(event.key)
    if (!recording) {
      if (!clears || shortcut === '') return
      event.preventDefault()
      record('')
      return
    }
    if (free && event.key === 'Tab') return
    event.preventDefault()
    event.stopPropagation()
    event.nativeEvent.stopImmediatePropagation()
    if (event.repeat) return
    if (free && !event.shiftKey && event.key === 'Escape') {
      stop()
      return
    }
    const next = clears ? '' : shortcutOf(event)
    if (next === null) setHeld(heldBy(event))
    else record(portableShortcut(next, apple))
  }

  const release = (event: KeyboardEvent<HTMLButtonElement>): void => {
    if (!recording && !swallowed.current) return
    event.preventDefault()
    swallowed.current = false
    if (recording) setHeld(heldBy(event))
  }

  const enter = (event: FocusEvent<HTMLButtonElement>): void => {
    if (proxy.current) onFocus?.({ ...event, currentTarget: proxy.current, target: proxy.current })
  }

  const leave = (event: FocusEvent<HTMLButtonElement>): void => {
    stop()
    if (proxy.current) onBlur?.({ ...event, currentTarget: proxy.current, target: proxy.current })
  }

  return (
    <div data-slot="field" data-recipe="control" data-variant={clearLabel === undefined ? 'inline' : 'field'} data-focus="outer" data-recording={recording ? '' : undefined}>
      <button
        ref={button}
        id={id}
        type="button"
        aria-pressed={recording}
        aria-label={label === undefined ? undefined : `${label}, ${spoken}`}
        aria-labelledby={label === undefined ? [labelledBy, valueId].filter(Boolean).join(' ') : undefined}
        aria-describedby={describedBy}
        aria-invalid={invalid}
        disabled={disabled}
        onClick={toggle}
        onKeyDown={press}
        onKeyUp={release}
        onFocus={enter}
        onBlur={leave}
        data-slot="input"
      >
        {parts.length > 0 ? (
          <span data-slot="caps" dir="ltr" aria-hidden="true">
            <Caps parts={parts} joined={caps === 'joined'} fresh={used} apple={apple} names={keyNames} />
          </span>
        ) : (
          <span data-slot="prompt" aria-hidden="true">
            {recording ? recordingLabel : placeholder}
          </span>
        )}
      </button>
      <span id={valueId} data-slot="spoken">
        {spoken}
      </span>
      <span role="status" data-slot="spoken">
        {used && (recording ? recordingLabel : spoken)}
      </span>
      <input {...wired} ref={composeRefs(ref, proxy)} type="text" readOnly tabIndex={-1} aria-hidden="true" disabled={disabled} onFocus={() => button.current?.focus()} data-slot="proxy" />
      <span data-slot="icon">
        <span data-slot="pulse">
          <StatusDot variant="live" aria-label={recordingLabel} aria-hidden="true" />
        </span>
        {clearLabel !== undefined && (
          <FieldButton aria-label={clearLabel} icon={<X />} tabIndex={-1} disabled={disabled} onMouseDown={keepFocus} onClick={() => onRecord('')} data-slot="clear" data-empty={shortcut === '' || recording ? '' : undefined} />
        )}
      </span>
    </div>
  )
}

// ── Field ─────────────────────────────────────────────────────────────────────

export function ShortcutField({ value, defaultValue, onValueChange, placeholder, recordingLabel, clearLabel, keyNames, variant, caps, size, ...control }: ShortcutFieldProps) {
  const [own, setOwn] = useState(defaultValue ?? '')
  const shortcut = value ?? own

  const record = (next: string): void => {
    if (next === shortcut) return
    setOwn(next)
    onValueChange?.(next)
  }

  return (
    <div data-component="shortcut-field" data-recipe="shortcut-field" data-variant={variant ?? 'field'} data-size={size}>
      <BaseField.Control
        {...control}
        value={shortcut}
        render={(input, { disabled }) => (
          <Recorder
            input={input}
            disabled={disabled}
            shortcut={shortcut}
            placeholder={placeholder}
            recordingLabel={recordingLabel}
            clearLabel={clearLabel}
            {...(keyNames ? { keyNames } : {})}
            {...(caps ? { caps } : {})}
            onRecord={record}
          />
        )}
      />
    </div>
  )
}

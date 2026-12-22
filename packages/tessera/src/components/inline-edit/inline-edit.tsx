'use client'

import { Field as BaseField } from '@base-ui/react/field'
import Check from 'lucide-react/icons/check'
import Pencil from 'lucide-react/icons/pencil'
import X from 'lucide-react/icons/x'
import { useLayoutEffect, useRef, useState, type FocusEvent, type MouseEvent } from 'react'
import { focusFieldOnPress } from '../../behavior/focus-field'
import { composeRefs } from '../../parts/compose-refs'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { Button } from '../button/button'
import { keepFocus } from '../search-field/field-button'
import { keptText, stemLength, unbroken } from './inline-edit-text'

// ── Types ─────────────────────────────────────────────────────────────────────

export const INLINE_EDIT_VARIANTS = ['plain', 'buttons'] as const

export type InlineEditVariant = (typeof INLINE_EDIT_VARIANTS)[number]

export type InlineEditLabels = { readonly edit: string; readonly save: string; readonly cancel: string }

type InputProps = Unstyled<BaseField.Control.Props, 'size' | 'type' | 'value' | 'defaultValue' | 'onValueChange' | 'placeholder' | 'children'>

type KeyEvent = Parameters<NonNullable<InputProps['onKeyDown']>>[0]

type Look =
  | { readonly variant?: 'plain'; readonly labels?: undefined; readonly size?: undefined }
  | { readonly variant: 'buttons'; readonly labels: InlineEditLabels; readonly size?: Choices['size'] }

type Start =
  | { readonly trigger?: 'click'; readonly editing?: undefined; readonly onEditingChange?: undefined }
  | { readonly trigger: 'double-click'; readonly editing?: boolean; readonly onEditingChange?: (editing: boolean) => void }

export type InlineEditProps = InputProps &
  Look &
  Start & {
    readonly value?: string
    readonly defaultValue?: string
    readonly onValueChange?: (value: string) => void
    readonly placeholder: string
    readonly multiline?: boolean
    readonly fileName?: boolean
    readonly align?: 'start' | 'end'
  }

type End = 'save' | 'cancel'

type ToolsProps = { readonly labels: InlineEditLabels; readonly size: Choices['size'] | undefined; readonly onEdit: () => void; readonly onEnd: (how: End) => void }

// ── Parts ─────────────────────────────────────────────────────────────────────

function selectText(input: HTMLInputElement | null, fileName: boolean): void {
  input?.focus({ preventScroll: true })
  input?.setSelectionRange(0, fileName ? stemLength(input.value) : input.value.length)
}

function Tools({ labels, size, onEdit, onEnd }: ToolsProps) {
  const look = { size: size ?? 'sm', onMouseDown: keepFocus } as const
  const save = ({ detail }: MouseEvent): void => {
    if (detail > 1) return
    onEnd('save')
  }
  return (
    <span data-slot="tools">
      <Button {...look} tabIndex={-1} aria-label={labels.edit} icon={<Pencil />} onClick={onEdit} data-slot="edit" />
      <Button {...look} aria-label={labels.save} icon={<Check />} onClick={save} data-slot="save" />
      <Button {...look} aria-label={labels.cancel} icon={<X />} onClick={() => onEnd('cancel')} data-slot="cancel" />
    </span>
  )
}

// ── Text ──────────────────────────────────────────────────────────────────────

export function InlineEdit({
  value,
  defaultValue,
  onValueChange,
  placeholder,
  required,
  multiline,
  fileName,
  align,
  variant,
  labels,
  size,
  trigger,
  editing,
  onEditingChange,
  onChange,
  onKeyDown,
  ref,
  ...props
}: InlineEditProps) {
  const root = useRef<HTMLSpanElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const origin = useRef<Element | null>(null)
  const leaving = useRef(false)
  const [own, setOwn] = useState(defaultValue ?? '')
  const [draft, setDraft] = useState<string | null>(null)
  const [opened, setOpened] = useState(false)
  const current = value ?? own
  const waits = trigger === 'double-click'
  const active = !waits || (editing ?? opened)

  const open = (next: boolean): void => {
    setOpened(next)
    onEditingChange?.(next)
  }

  const settle = (how: End): void => {
    const next = how === 'save' && draft !== null ? keptText(draft, current, { required: required === true, multiline: multiline === true }) : current
    setDraft(null)
    if (next !== current) {
      setOwn(next)
      onValueChange?.(next)
    }
    if (waits) open(false)
  }

  const leave = (how: End): void => {
    const { activeElement } = document
    leaving.current = true
    settle(how)
    if (activeElement instanceof HTMLElement && root.current?.contains(activeElement)) activeElement.blur()
    leaving.current = false
    if (origin.current instanceof HTMLElement && origin.current.isConnected) origin.current.focus({ preventScroll: true })
    origin.current = null
  }

  const blur = (event: FocusEvent<HTMLElement>): void => {
    const next = event.relatedTarget
    if (leaving.current || (next instanceof Node && event.currentTarget.contains(next))) return
    settle('save')
    origin.current = null
  }

  const keys = (event: KeyEvent): void => {
    onKeyDown?.(event)
    if (event.defaultPrevented || event.nativeEvent.isComposing) return
    const saves = event.key === 'Enter' && !(multiline && event.shiftKey)
    if (!saves && event.key !== 'Escape') return
    event.preventDefault()
    event.stopPropagation()
    event.nativeEvent.stopImmediatePropagation()
    leave(saves ? 'save' : 'cancel')
  }

  useLayoutEffect(() => {
    if (!waits || !active) return
    if (document.activeElement !== field.current) origin.current = document.activeElement
    selectText(field.current, fileName === true)
  }, [waits, active, fileName])

  return (
    <span
      ref={root}
      onBlur={blur}
      onDoubleClick={active ? undefined : () => open(true)}
      data-component="inline-edit"
      data-recipe="inline-edit"
      data-variant={variant ?? 'plain'}
      data-waits={active ? undefined : ''}
      data-lines={multiline ? 'many' : 'one'}
      data-align={align}
    >
      <span onMouseDown={active ? focusFieldOnPress : undefined} data-slot="field" data-recipe="control" data-variant="inline" data-focus="outer">
        <BaseField.Control
          autoComplete="off"
          spellCheck={false}
          {...props}
          {...(multiline ? { render: <textarea rows={1} /> } : {})}
          ref={composeRefs(ref, field)}
          placeholder={placeholder}
          inert={!active}
          value={draft ?? current}
          onChange={(event) => {
            onChange?.(event)
            setDraft(event.currentTarget.value)
          }}
          onKeyDown={keys}
          data-slot="input"
        />
        {!multiline && (
          <span data-slot="room" aria-hidden="true">
            {unbroken((draft ?? current) || placeholder)}
          </span>
        )}
      </span>
      {!active && <span data-slot="spoken">{current === '' ? placeholder : current}</span>}
      {labels && <Tools labels={labels} size={size} onEdit={() => selectText(field.current, fileName === true)} onEnd={leave} />}
    </span>
  )
}

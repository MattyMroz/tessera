'use client'

import type { Field as BaseField } from '@base-ui/react/field'
import SearchIcon from 'lucide-react/icons/search'
import X from 'lucide-react/icons/x'
import { useRef } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { Input } from '../input/input'
import { Kbd } from '../kbd/kbd'
import { capsOf, standardNames } from '../shortcut-field/shortcut-field-keys'
import { useApple, useShortcut } from '../shortcut-field/shortcut-field-listen'
import { Spinner } from '../spinner/spinner'
import { FieldButton, keepFocus } from './field-button'
import { eraseText } from './search-field-erase'

// ── Types ─────────────────────────────────────────────────────────────────────

export const SEARCH_FIELD_VARIANTS = ['field', 'button', 'icon'] as const

export type SearchFieldVariant = (typeof SEARCH_FIELD_VARIANTS)[number]

type Look = { readonly variant?: 'field' | 'icon'; readonly searchLabel?: undefined } | { readonly variant: 'button'; readonly searchLabel: string }

type InputProps = Unstyled<BaseField.Control.Props, 'size' | 'type' | 'value' | 'defaultValue' | 'onValueChange' | 'children'>

type KeyEvent = Parameters<NonNullable<InputProps['onKeyDown']>>[0]

export type SearchFieldProps = InputProps &
  Look & {
    readonly value?: string
    readonly defaultValue?: string
    readonly onValueChange?: (value: string) => void
    readonly onSearch?: (value: string) => void
    readonly clearLabel: string
    readonly shortcut?: string
    readonly loading?: string | undefined
    readonly size?: Choices['size']
  }

// ── Parts ─────────────────────────────────────────────────────────────────────

function Lens({ loading }: { readonly loading: string | undefined }) {
  return loading === undefined ? <SearchIcon /> : <Spinner aria-label={loading} />
}

function Shortcut({ shortcut, apple }: { readonly shortcut: string; readonly apple: boolean }) {
  const caps = capsOf(shortcut, apple)
  return apple ? (
    <Kbd aria-hidden="true" data-search-field="keys">
      {caps.join('')}
    </Kbd>
  ) : (
    <Kbd aria-hidden="true" keys={caps} data-search-field="keys" />
  )
}

// ── Field ─────────────────────────────────────────────────────────────────────

export function SearchField({
  variant,
  value,
  defaultValue,
  onValueChange,
  onSearch,
  clearLabel,
  searchLabel,
  shortcut,
  loading,
  size,
  placeholder,
  onKeyDown,
  ref,
  ...props
}: SearchFieldProps) {
  const input = useRef<HTMLInputElement>(null)
  const apple = useApple()
  const look = variant ?? 'field'

  useShortcut(shortcut, () => {
    input.current?.focus()
    input.current?.select()
  })

  const erase = (): void => {
    if (!input.current) return
    eraseText(input.current)
    onSearch?.('')
  }

  const keys = (event: KeyEvent): void => {
    onKeyDown?.(event)
    if (event.defaultPrevented || event.nativeEvent.isComposing) return
    if (event.key === 'Enter') onSearch?.(event.currentTarget.value)
    if (event.key !== 'Escape' || event.currentTarget.value === '' || event.currentTarget.readOnly) return
    event.preventDefault()
    event.stopPropagation()
    event.nativeEvent.stopImmediatePropagation()
    erase()
  }

  const field = (
    <Input
      autoComplete="off"
      enterKeyHint="search"
      {...props}
      {...(value === undefined ? { defaultValue } : { value })}
      {...(onValueChange ? { onValueChange: (next: string) => onValueChange(next) } : {})}
      {...(size ? { size } : {})}
      ref={composeRefs(ref, input)}
      type="search"
      placeholder={placeholder ?? ' '}
      aria-keyshortcuts={shortcut === undefined ? undefined : standardNames(shortcut, apple)}
      onKeyDown={keys}
      data-search-field="input"
      start={look === 'field' ? <Lens loading={loading} /> : undefined}
      end={
        <>
          {look === 'field' && shortcut !== undefined && <Shortcut shortcut={shortcut} apple={apple} />}
          {look === 'icon' && (
            <span data-search-field="lens">
              <Lens loading={loading} />
            </span>
          )}
          <FieldButton aria-label={clearLabel} icon={<X />} tabIndex={-1} onMouseDown={keepFocus} onClick={erase} data-slot="clear" />
          {searchLabel !== undefined && (
            <FieldButton
              type="submit"
              variant="solid"
              aria-label={loading ?? searchLabel}
              icon={<SearchIcon />}
              busy={loading !== undefined}
              onMouseDown={keepFocus}
              onClick={() => onSearch?.(input.current?.value ?? '')}
              data-slot="submit"
            />
          )}
        </>
      }
    />
  )

  if (look !== 'icon') return field
  return (
    <div data-component="search-field" data-recipe="search-field" data-size={size}>
      {field}
    </div>
  )
}

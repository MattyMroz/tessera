'use client'

import { Field as BaseField } from '@base-ui/react/field'
import { useId, useState, type ChangeEvent, type ComponentProps, type CSSProperties } from 'react'
import { focusFieldOnPress } from '../../behavior/focus-field'
import type { InstanceValues } from '../../parts/instance'
import type { Choices } from '../../theme/theme'
import type { Unstyled } from '../../parts/unstyled'
import { Tooltip } from '../tooltip/tooltip'
import { countState, lengthOf, plainCount, type FormatCount } from './textarea-count'
import { resizeByHandle } from './textarea-resize'

// ── Types ─────────────────────────────────────────────────────────────────────

type Resizing = { readonly resizable?: false; readonly resizeLabel?: undefined } | { readonly resizable: boolean; readonly resizeLabel: string }

export type TextareaProps = Unstyled<ComponentProps<'textarea'>> &
  Resizing & {
    size?: Choices['size']
    maxRows?: number
    limit?: number
    formatCount?: FormatCount
  }

// ── Parts ─────────────────────────────────────────────────────────────────────

function Handle({ label }: { readonly label: string | undefined }) {
  return (
    <Tooltip content={label} side="bottom">
      <span ref={resizeByHandle} role="separator" tabIndex={0} aria-orientation="horizontal" aria-label={label} data-slot="handle">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
          <path d="M18 7L7 18M18 13.5L13.5 18" />
        </svg>
      </span>
    </Tooltip>
  )
}

export function Textarea({
  size,
  maxRows,
  resizable,
  resizeLabel,
  limit,
  formatCount,
  value,
  defaultValue,
  disabled,
  id,
  name,
  onChange,
  'aria-describedby': describedBy,
  ...props
}: TextareaProps) {
  const countId = useId()
  const [typed, setTyped] = useState(() => lengthOf(defaultValue))
  const count = value === undefined ? typed : lengthOf(value)
  const state = limit === undefined ? 'within' : countState(count, limit)

  const change = (event: ChangeEvent<HTMLTextAreaElement>): void => {
    onChange?.(event)
    if (value === undefined) setTyped(event.currentTarget.value.length)
  }

  return (
    <div data-component="textarea" data-control="field">
      <div data-slot="control" data-recipe="control" data-variant="field" data-size={size} data-focus="outer" onMouseDown={focusFieldOnPress}>
        <BaseField.Control
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          id={id}
          name={name}
          aria-describedby={limit === undefined ? describedBy : [describedBy, countId].filter(Boolean).join(' ')}
          {...(state === 'over' && { 'aria-invalid': true })}
          render={
            <textarea
              spellCheck={false}
              {...props}
              onChange={change}
              data-slot="input"
              data-max-rows={maxRows === undefined ? undefined : ''}
              style={{ '--ts-i-value': maxRows ?? 0 } satisfies InstanceValues as CSSProperties}
            />
          }
        />
        {resizable && <Handle label={resizeLabel} />}
      </div>
      {limit !== undefined && (
        <span
          id={countId}
          data-slot="count"
          data-recipe="text"
          data-variant={state === 'over' ? 'error' : 'description'}
          data-tone={state === 'near' ? 'warning' : undefined}
          data-numeric=""
        >
          {(formatCount ?? plainCount)(count, limit)}
        </span>
      )}
    </div>
  )
}

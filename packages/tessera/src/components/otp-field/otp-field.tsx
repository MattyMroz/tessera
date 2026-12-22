'use client'

import { DirectionProvider } from '@base-ui/react/direction-provider'
import { OTPField as BaseOtp } from '@base-ui/react/otp-field'
import Check from 'lucide-react/icons/check'
import { Fragment, useEffect, useId, useLayoutEffect, useRef, type ComponentProps, type CSSProperties } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import type { InstanceValues } from '../../parts/instance'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import { CODE_LENGTH, groupCells } from './otp-field-cells'
import { shake } from './otp-field-shake'

// ── Constants ─────────────────────────────────────────────────────────────────

const INPUT = "[data-slot='input']"
const ZERO_WIDTH_SPACE = '\u200b'
const OWN_FIELD = { 'data-recipe': 'control', 'data-variant': 'field', 'data-focus': 'outer' } as const

// ── Types ─────────────────────────────────────────────────────────────────────

export const OTP_FIELD_VARIANTS = ['cells', 'field'] as const

export type OtpFieldVariant = (typeof OTP_FIELD_VARIANTS)[number]

export const OTP_FIELD_STATUSES = ['checking', 'verified'] as const

export type OtpFieldStatus = (typeof OTP_FIELD_STATUSES)[number]

type Look = {
  readonly cellLabel: (place: number, length: number) => string
  readonly variant?: OtpFieldVariant | undefined
  readonly groups?: readonly number[] | undefined
  readonly mask?: boolean | undefined
  readonly status?: OtpFieldStatus | undefined
  readonly size?: Choices['size'] | undefined
  readonly sliding?: Choices['sliding'] | undefined
}

export type OtpFieldProps = Look & Unstyled<BaseOtp.Root.Props, 'children' | 'length' | 'mask' | 'dir'> & { readonly length?: number }

type RowProps = Look & Unstyled<ComponentProps<'div'>> & { readonly length: number; readonly code: string; readonly wrong: boolean }

type CellProps = {
  readonly index: number
  readonly char: string
  readonly masked: boolean
  readonly own: boolean
  readonly label: string | undefined
  readonly labelledBy: string | undefined
}

// ── Cells ─────────────────────────────────────────────────────────────────────

function Cell({ index, char, masked, own, label, labelledBy }: CellProps) {
  const filled = char !== ''
  return (
    <span
      data-slot="cell"
      data-filled={filled ? '' : undefined}
      style={{ '--ts-i-value': index } satisfies InstanceValues as CSSProperties}
      {...(own ? OWN_FIELD : {})}
    >
      <BaseOtp.Input data-slot="input" aria-label={label} aria-labelledby={labelledBy} />
      <span data-slot="digit" aria-hidden="true">
        {filled && <span data-slot={masked ? 'dot' : 'char'}>{masked ? null : char}</span>}
      </span>
      <span data-slot="tick" aria-hidden="true">
        <span data-slot="window">
          <span data-slot="mark">
            <Check />
          </span>
        </span>
      </span>
    </span>
  )
}

function Row({ ref, code, length, wrong, cellLabel, variant, groups, mask, status, size, sliding, ...root }: RowProps) {
  const own = useId()
  const node = useRef<HTMLDivElement>(null)
  const wasWrong = useRef(wrong)
  const light = usePill({ axis: 'x', items: INPUT, focus: true, follow: true })
  const id = root['aria-label'] === undefined ? root.id : own
  const name = root['aria-label'] === undefined ? root['aria-labelledby'] : own

  useLayoutEffect(() => {
    light.select(null, null, status !== undefined)
  }, [light, status])
  useEffect(() => {
    if (wrong && !wasWrong.current && node.current) shake(node.current)
    wasWrong.current = wrong
  }, [wrong])

  return (
    <div
      {...root}
      ref={composeRefs(ref, node, light.container)}
      id={id}
      dir="ltr"
      data-component="otp-field"
      data-recipe="otp-field"
      data-variant={variant ?? 'cells'}
      data-status={status}
      data-size={size}
      data-sliding={sliding}
    >
      <Pill variant="hover" pill={light.pill} />
      <span data-slot="strut" aria-hidden="true">
        {ZERO_WIDTH_SPACE}
      </span>
      {groupCells(length, groups).map((cells, part) => (
        <Fragment key={part}>
          {part > 0 && <span data-slot="dash" aria-hidden="true" />}
          <span data-slot="part">
            {cells.map((index) => (
              <Cell
                key={index}
                index={index}
                char={code[index] ?? ''}
                masked={mask ?? false}
                own={variant !== 'field'}
                label={index === 0 ? undefined : cellLabel(index + 1, length)}
                labelledBy={index === 0 ? name : undefined}
              />
            ))}
          </span>
        </Fragment>
      ))}
    </div>
  )
}

// ── Field ─────────────────────────────────────────────────────────────────────

export function OtpField({ length, cellLabel, variant, groups, mask, status, size, sliding, readOnly, ...props }: OtpFieldProps) {
  const look = { cellLabel, variant, groups, mask, status, size, sliding }
  return (
    <DirectionProvider direction="ltr">
      <BaseOtp.Root
        {...props}
        length={length ?? CODE_LENGTH}
        mask={mask}
        readOnly={readOnly || status !== undefined}
        aria-busy={status === 'checking' || undefined}
        render={(root, state) => <Row {...root} {...look} code={state.value} length={state.length} wrong={state.valid === false} />}
      />
    </DirectionProvider>
  )
}

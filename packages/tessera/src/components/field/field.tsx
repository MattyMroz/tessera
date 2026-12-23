'use client'

import { Field as BaseField } from '@base-ui/react/field'
import { useId, useRef, type ReactNode } from 'react'
import { FieldScope, joinIds } from '../../behavior/field-scope'
import { useFormTurn } from '../../behavior/form-reset'
import { useOff } from '../../behavior/off-scope'
import { BARE, isFilled, type NativeProps } from '../../blocks/cell/native'
import { Field as FieldBlock, type FieldProps as FieldBlockProps } from '../../blocks/field/field'
import { Text } from '../../blocks/text/text'

type FieldOwn = Pick<FieldBlockProps, 'aside'> & {
  readonly label: ReactNode
  readonly end?: ReactNode
  readonly hint?: ReactNode
  readonly error?: ReactNode
  readonly name?: string | undefined
  readonly disabled?: boolean | undefined
  readonly validate?: ((value: unknown) => string | null) | undefined
  readonly children: ReactNode
}

export type FieldProps = NativeProps<'div', FieldOwn>

export function Field({ aside, label, end, hint, error, validate, children, ...rest }: FieldProps) {
  const root = useRef<HTMLDivElement>(null)
  const turn = useFormTurn(root)
  const isOff = useOff(rest.disabled)
  const [nameId, hintId, errorId] = [useId(), useId(), useId()]
  const [hasHint, hasError] = [isFilled(hint), isFilled(error)]
  const surround = (isInvalid: boolean) => (
    <FieldScope disabled={isOff} isInvalid={isInvalid} labelledBy={nameId} describedBy={joinIds(hasHint && hintId, isInvalid && errorId)}>
      {children}
    </FieldScope>
  )
  return (
    <BaseField.Root
      key={turn}
      {...rest}
      {...BARE}
      disabled={isOff}
      validate={validate}
      validationMode="onBlur"
      invalid={hasError ? true : undefined}
      render={
        <FieldBlock
          ref={root}
          aside={aside}
          label={
            <BaseField.Label id={nameId} render={<Text as="label" kind="label" />}>
              {label}
            </BaseField.Label>
          }
          value={
            isFilled(end) && (
              <Text quiet numeric>
                {end}
              </Text>
            )
          }
          control={<BaseField.Validity>{({ validity }) => surround(hasError || (validity.valid === false && !isOff))}</BaseField.Validity>}
          error={<BaseField.Error id={errorId} {...(hasError && { match: true, children: error })} render={<Text as="p" kind="caption" tone="danger" />} />}
          hint={
            hasHint && (
              <BaseField.Description id={hintId} render={<Text as="p" kind="caption" quiet />}>
                {hint}
              </BaseField.Description>
            )
          }
        />
      }
    />
  )
}

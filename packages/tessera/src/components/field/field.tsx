'use client'

import { Field as BaseField } from '@base-ui/react/field'
import { useId, useRef, type ReactNode } from 'react'
import { FieldScope, joinIds, useOutside, type Outside } from '../../behavior/field-scope'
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

type FieldControlProps = {
  readonly outside: Outside
  readonly nameId: string
  readonly hintId: string | undefined
  readonly errorId: string
  readonly hasError: boolean
  readonly isOff: boolean
  readonly children: ReactNode
}

export function Field({ aside, label, end, hint, error, validate, children, ...rest }: FieldProps) {
  const root = useRef<HTMLDivElement>(null)
  const turn = useFormTurn(root)
  const isOff = useOff(rest.disabled)
  const outside = useOutside()
  const [nameId, hintId, errorId] = [useId(), useId(), useId()]
  const [hasHint, hasError] = [isFilled(hint), isFilled(error)]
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
          control={
            <FieldControl {...{ outside, nameId, errorId, hasError, isOff }} hintId={hasHint ? hintId : undefined}>
              {children}
            </FieldControl>
          }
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

function FieldControl({ outside, nameId, hintId, errorId, hasError, isOff, children }: FieldControlProps) {
  return (
    <BaseField.Validity>
      {({ validity }) => {
        const isInvalid = hasError || (validity.valid === false && !isOff)
        return (
          <FieldScope {...{ outside, isInvalid }} disabled={isOff} labelledBy={nameId} describedBy={joinIds(hintId, isInvalid && errorId)}>
            {children}
          </FieldScope>
        )
      }}
    </BaseField.Validity>
  )
}

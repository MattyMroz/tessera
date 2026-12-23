'use client'

import { Field as BaseField } from '@base-ui/react/field'
import { useRef, type ReactNode } from 'react'
import { useFormTurn } from '../../behavior/form-reset'
import { OffScope } from '../../behavior/off-scope'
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
  const hasError = isFilled(error)
  const words = <Text as="p" kind="caption" tone="danger" />
  return (
    <BaseField.Root
      key={turn}
      {...rest}
      {...BARE}
      validate={validate}
      validationMode="onBlur"
      invalid={hasError ? true : undefined}
      render={
        <FieldBlock
          ref={root}
          aside={aside}
          label={<BaseField.Label render={<Text as="label" kind="label" />}>{label}</BaseField.Label>}
          value={
            isFilled(end) && (
              <Text quiet numeric>
                {end}
              </Text>
            )
          }
          control={<OffScope disabled={rest.disabled}>{children}</OffScope>}
          error={
            hasError ? (
              <BaseField.Error match render={words}>
                {error}
              </BaseField.Error>
            ) : (
              <BaseField.Error render={words} />
            )
          }
          hint={isFilled(hint) && <BaseField.Description render={<Text as="p" kind="caption" quiet />}>{hint}</BaseField.Description>}
        />
      }
    />
  )
}

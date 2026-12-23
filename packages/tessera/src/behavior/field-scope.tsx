'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { OffScope } from './off-scope'

export type FieldState = { readonly isInvalid: boolean; readonly labelledBy: string | undefined; readonly describedBy: string | undefined }

type FieldScopeProps = FieldState & { readonly disabled: boolean | undefined; readonly children: ReactNode }

const NO_FIELD: FieldState = { isInvalid: false, labelledBy: undefined, describedBy: undefined }

const FieldContext = createContext(NO_FIELD)

export function useField(): FieldState {
  return useContext(FieldContext)
}

export function FieldScope({ disabled, children, ...state }: FieldScopeProps) {
  return (
    <FieldContext value={state}>
      <OffScope disabled={disabled}>{children}</OffScope>
    </FieldContext>
  )
}

export function joinIds(...ids: readonly (string | false | undefined)[]): string | undefined {
  return ids.filter(Boolean).join(' ') || undefined
}

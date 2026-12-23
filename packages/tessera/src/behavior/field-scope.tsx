'use client'

import { FieldRootContext, useFieldRootContext } from '@base-ui/react/internals/field-root-context'
import { LabelableProvider } from '@base-ui/react/internals/labelable-provider'
import { createContext, useContext, type ReactNode } from 'react'
import { OffScope, OnScope } from './off-scope'

export type FieldState = { readonly isInvalid: boolean; readonly labelledBy: string | undefined; readonly describedBy: string | undefined }

export type Outside = ReturnType<typeof useFieldRootContext>

type FieldInside = FieldState & { readonly outside: Outside | undefined }

type FieldScopeProps = FieldInside & { readonly disabled: boolean; readonly children: ReactNode }

const NO_FIELD: FieldInside = { isInvalid: false, labelledBy: undefined, describedBy: undefined, outside: undefined }

const FieldContext = createContext(NO_FIELD)

export function useField(): FieldState {
  return useContext(FieldContext)
}

export function useOutside(): Outside {
  return useFieldRootContext()
}

export function FieldScope({ disabled, children, ...field }: FieldScopeProps) {
  return (
    <FieldContext value={field}>
      <OffScope disabled={disabled}>{children}</OffScope>
    </FieldContext>
  )
}

export function WindowScope({ children }: { readonly children: ReactNode }) {
  const { outside } = useContext(FieldContext)
  const content = <OnScope>{children}</OnScope>
  if (!outside) return content
  return (
    <FieldContext value={NO_FIELD}>
      <FieldRootContext value={outside}>
        <LabelableProvider>
          <LabelableProvider>{content}</LabelableProvider>
        </LabelableProvider>
      </FieldRootContext>
    </FieldContext>
  )
}

export function joinIds(...ids: readonly (string | false | undefined)[]): string | undefined {
  return ids.filter(Boolean).join(' ') || undefined
}

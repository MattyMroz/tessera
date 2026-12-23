'use client'

import { createContext, useContext, type ReactNode } from 'react'

type OffScopeProps = { readonly disabled: boolean | undefined; readonly children: ReactNode }

const OffContext = createContext(false)

export function useOff(disabled: boolean | undefined): boolean {
  const isAroundOff = useContext(OffContext)
  return isAroundOff || disabled === true
}

export function OffScope({ disabled, children }: OffScopeProps) {
  return <OffContext value={useOff(disabled)}>{children}</OffContext>
}

export function OnScope({ children }: Pick<OffScopeProps, 'children'>) {
  return <OffContext value={false}>{children}</OffContext>
}

'use client'

import { createContext, useContext, type ReactNode } from 'react'
import type { Accent } from './accent'
import type { Choices } from './choices'

export type Place = {
  readonly mode?: Choices['mode']
  readonly accent?: Accent | undefined
  readonly size?: Choices['size']
}

const WHOLE_PAGE: Place = {}

const PlaceContext = createContext(WHOLE_PAGE)

export function usePlace(): Place {
  return useContext(PlaceContext)
}

export function PlaceScope({ mode, accent, size, children }: Place & { readonly children: ReactNode }) {
  const around = usePlace()
  if (mode === undefined && accent === undefined && size === undefined) return children
  return <PlaceContext value={{ mode: mode ?? around.mode, accent: accent ?? around.accent, size: size ?? around.size }}>{children}</PlaceContext>
}

'use client'

import { DirectionProvider } from '@base-ui/react/direction-provider'
import { createContext, useContext, type ReactNode } from 'react'
import type { Accent } from './accent'
import type { Choices, Mode } from './choices'

export const DIRECTIONS = ['ltr', 'rtl'] as const

export type Direction = (typeof DIRECTIONS)[number]

export type Place = {
  readonly mode?: Mode | undefined
  readonly accent?: Accent | undefined
  readonly size?: Choices['size']
  readonly dir?: Direction | undefined
}

type PlaceScopeProps = Omit<Place, 'dir'> & { readonly dir?: string | undefined; readonly children: ReactNode }

const WHOLE_PAGE: Place = {}

const PlaceContext = createContext(WHOLE_PAGE)

export function usePlace(): Place {
  return useContext(PlaceContext)
}

export function PlaceScope({ mode, accent, size, dir, children }: PlaceScopeProps) {
  const around = usePlace()
  const place = {
    mode: mode ?? around.mode,
    accent: accent ?? around.accent,
    size: size ?? around.size,
    dir: DIRECTIONS.find((direction) => direction === dir) ?? around.dir,
  }
  return (
    <DirectionProvider direction={place.dir ?? 'ltr'}>
      <PlaceContext value={place}>{children}</PlaceContext>
    </DirectionProvider>
  )
}

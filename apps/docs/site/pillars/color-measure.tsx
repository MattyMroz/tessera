'use client'

import { linearOfBytes, type Linear } from '@mattymroz/tessera/theme/color-math'
import { comparisonsOf, differenceOf, type ColorPair } from '@mattymroz/tessera/theme/color-spec'
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { ColorScope, type Mode } from './color-scope'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Difference = { readonly value: number; readonly on: string }

export type Differences = ReadonlyMap<string, Difference>

type Read<T> = (host: HTMLElement) => T

// ── Paint ─────────────────────────────────────────────────────────────────────

const PIXEL = [0, 0, 1, 1] as const

function brushOf(document: Document): CanvasRenderingContext2D {
  const canvas = document.createElement('canvas')
  canvas.width = 1
  canvas.height = 1
  const brush = canvas.getContext('2d', { willReadFrequently: true })
  if (!brush) throw new Error('This browser has no canvas to measure colors on')
  return brush
}

function computedIn(host: HTMLElement, layers: Iterable<string>): ReadonlyMap<string, string> {
  const shelf = host.ownerDocument.createElement('div')
  const probes = new Map<string, HTMLElement>()
  shelf.hidden = true
  for (const layer of layers) {
    const probe = host.ownerDocument.createElement('i')
    probe.style.backgroundColor = layer
    shelf.append(probe)
    probes.set(layer, probe)
  }
  host.append(shelf)
  const colors = new Map(Array.from(probes, ([layer, probe]) => [layer, getComputedStyle(probe).backgroundColor]))
  shelf.remove()
  return colors
}

export function paintsIn(host: HTMLElement, stacks: readonly (readonly string[])[]): readonly Linear[] {
  const colors = computedIn(host, new Set(stacks.flat()))
  const brush = brushOf(host.ownerDocument)
  return stacks.map((layers) => {
    for (const layer of layers.toReversed()) {
      brush.fillStyle = colors.get(layer) ?? ''
      brush.fillRect(...PIXEL)
    }
    return linearOfBytes(brush.getImageData(...PIXEL).data)
  })
}

export function differencesIn(host: HTMLElement, pairs: readonly ColorPair[]): Differences {
  const comparisons = pairs.flatMap((pair) => comparisonsOf(pair).map((comparison) => ({ ...comparison, pair })))
  const fronts = paintsIn(host, comparisons.map(({ front }) => front))
  const grounds = paintsIn(host, comparisons.map(({ ground }) => ground))
  const lowest = new Map<string, Difference>()
  for (const [index, { pair, on }] of comparisons.entries()) {
    const [front, ground] = [fronts[index], grounds[index]]
    if (!front || !ground) continue
    const value = differenceOf(pair.kind, front, ground)
    if (value < (lowest.get(pair.name)?.value ?? Infinity)) lowest.set(pair.name, { value, on })
  }
  return lowest
}

export function shownRatio(contrast: number): string {
  return contrast >= 10 ? `${Math.floor(contrast)}:1` : `${(Math.floor(contrast * 10) / 10).toFixed(1)}:1`
}

export function shownPoints(distance: number): string {
  return (Math.floor(distance * 1000) / 10).toFixed(1)
}

// ── Readings ──────────────────────────────────────────────────────────────────

const WATCHED = { attributeFilter: ['data-mode', 'data-accent', 'data-neutral', 'style'] }

function watchColors(hosts: readonly HTMLElement[], run: () => void): () => void {
  const first = window.setTimeout(run)
  const watcher = new MutationObserver(run)
  for (const host of [document.documentElement, ...hosts]) watcher.observe(host, WATCHED)
  return () => {
    window.clearTimeout(first)
    watcher.disconnect()
  }
}

export function useColorReading<T>(host: RefObject<HTMLElement | null>, read: Read<T>): T | undefined {
  const [reading, setReading] = useState<T>()

  useEffect(() => {
    const element = host.current
    if (!element) return
    return watchColors([element], () => setReading(read(element)))
  }, [host, read])

  return reading
}

export function useBothModes<T>(read: Read<T>): readonly [probes: ReactNode, readings: Readonly<Record<Mode, T>> | undefined] {
  const light = useRef<HTMLDivElement>(null)
  const dark = useRef<HTMLDivElement>(null)
  const [readings, setReadings] = useState<Readonly<Record<Mode, T>>>()

  useEffect(() => {
    const [bright, dim] = [light.current, dark.current]
    if (!bright || !dim) return
    return watchColors([bright, dim], () => setReadings({ light: read(bright), dark: read(dim) }))
  }, [read])

  const probes = (
    <>
      <ColorScope ref={light} mode="light" hidden />
      <ColorScope ref={dark} mode="dark" hidden />
    </>
  )
  return [probes, readings]
}

'use client'

import { distance, linearOfBytes, readingContrast, type Linear } from '@mattymroz/tessera/theme/color-math'
import { comparisonsOf, differenceOf, type ColorPair } from '@mattymroz/tessera/theme/color-spec'
import type { Choices } from '@mattymroz/tessera/theme/theme'
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { ColorScope, type Mode } from './color-scope'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Difference = { readonly value: number; readonly on: string }

export type Differences = ReadonlyMap<string, Difference>

export type Pace = 'live' | 'calm'

type Read<T> = (host: HTMLElement) => T

type Shelf = { readonly element: HTMLElement; readonly samples: Map<string, HTMLElement> }

// ── Paint ─────────────────────────────────────────────────────────────────────

const PIXEL = [0, 0, 1, 1] as const
const MOST_SAMPLES = 600
const shelves = new WeakMap<HTMLElement, Shelf>()

function brushOf(document: Document): CanvasRenderingContext2D {
  const canvas = document.createElement('canvas')
  canvas.width = 1
  canvas.height = 1
  const brush = canvas.getContext('2d', { willReadFrequently: true })
  if (!brush) throw new Error('This browser has no canvas to measure colors on')
  return brush
}

function shelfIn(host: HTMLElement): Shelf {
  const shelf = shelves.get(host) ?? { element: host.ownerDocument.createElement('div'), samples: new Map<string, HTMLElement>() }
  if (shelf.samples.size > MOST_SAMPLES) {
    shelf.element.replaceChildren()
    shelf.samples.clear()
  }
  if (shelf.element.parentElement !== host) {
    shelf.element.hidden = true
    host.append(shelf.element)
    shelves.set(host, shelf)
  }
  return shelf
}

function samplesIn(host: HTMLElement, layers: Iterable<string>): readonly (readonly [layer: string, sample: HTMLElement])[] {
  const { element, samples } = shelfIn(host)
  return Array.from(layers, (layer) => {
    const known = samples.get(layer)
    if (known) return [layer, known] as const
    const sample = host.ownerDocument.createElement('i')
    sample.style.backgroundColor = layer
    element.append(sample)
    samples.set(layer, sample)
    return [layer, sample] as const
  })
}

export function paintsIn(host: HTMLElement, stacks: readonly (readonly string[])[]): readonly Linear[] {
  const colors = new Map(samplesIn(host, new Set(stacks.flat())).map(([layer, sample]) => [layer, getComputedStyle(sample).backgroundColor]))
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
  const paints = paintsIn(host, comparisons.flatMap(({ front, ground }) => [front, ground]))
  const lowest = new Map<string, Difference>()
  for (const [index, { pair, on }] of comparisons.entries()) {
    const [front, ground] = [paints[index * 2], paints[index * 2 + 1]]
    if (!front || !ground) continue
    const value = differenceOf(pair.kind, front, ground)
    if (value < (lowest.get(pair.name)?.value ?? Infinity)) lowest.set(pair.name, { value, on })
  }
  return lowest
}

export function lowestReadingIn(host: HTMLElement, pairs: readonly ColorPair[]): number {
  const paints = paintsIn(host, pairs.flatMap((pair) => comparisonsOf(pair).flatMap(({ front, ground }) => [front, ground])))
  return paints.reduce((lowest, ground, index) => {
    const front = paints[index - 1]
    return index % 2 === 0 || !front ? lowest : Math.min(lowest, readingContrast(front, ground))
  }, Infinity)
}

// ── Share ─────────────────────────────────────────────────────────────────────

type Box = { readonly left: number; readonly top: number; readonly right: number; readonly bottom: number }

const SAME_COLOR = 0.06

function common(one: Box, other: Box): Box {
  return { left: Math.max(one.left, other.left), top: Math.max(one.top, other.top), right: Math.min(one.right, other.right), bottom: Math.min(one.bottom, other.bottom) }
}

function areaOf({ left, top, right, bottom }: Box): number {
  return Math.max(0, right - left) * Math.max(0, bottom - top)
}

function strengthIn(host: HTMLElement): (color: string) => number {
  const brush = brushOf(host.ownerDocument)
  const [accent = [0, 0, 0]] = paintsIn(host, [['var(--ts-color-tint)']])
  const known = new Map<string, number>()
  return (color) => {
    const before = known.get(color)
    if (before !== undefined) return before
    brush.clearRect(...PIXEL)
    brush.fillStyle = color
    brush.fillRect(...PIXEL)
    const { data } = brush.getImageData(...PIXEL)
    const strength = distance(linearOfBytes(data), accent) < SAME_COLOR ? (data[3] ?? 0) / 255 : 0
    known.set(color, strength)
    return strength
  }
}

function accentShare(host: HTMLElement): number {
  const strengthOf = strengthIn(host)
  const inked = (element: Element, seen: number, frame: Box): number => {
    const style = getComputedStyle(element)
    const own = seen * Number(style.opacity)
    if (own === 0 || style.display === 'none' || style.visibility === 'hidden') return 0
    const box = common(element.getBoundingClientRect(), frame)
    const plate = Math.max(strengthOf(style.backgroundColor), strengthOf(getComputedStyle(element, '::before').backgroundColor))
    const inside = style.overflowX === 'visible' ? frame : box
    return Array.from(element.children).reduce((sum, child) => sum + inked(child, own, inside), areaOf(box) * plate * own)
  }
  const frame = host.getBoundingClientRect()
  return inked(host, 1, frame) / areaOf(frame)
}

// ── Words ─────────────────────────────────────────────────────────────────────

export function shownRatio(contrast: number): string {
  const digits = contrast >= 10 ? 0 : contrast >= 2 ? 1 : 2
  return `${(Math.floor(contrast * 10 ** digits) / 10 ** digits).toFixed(digits)}:1`
}

export function shownReading(contrast: number): string {
  return `Lc ${Math.floor(contrast)}`
}

export function shownPoints(step: number): string {
  return (Math.floor(step * 1000) / 10).toFixed(1)
}

export function shownShare(share: number): string {
  return `${(share * 100).toFixed(1)}%`
}

// ── Readings ──────────────────────────────────────────────────────────────────

const WATCHED = { attributeFilter: ['data-mode', 'data-accent', 'data-neutral', 'style'] }
const SETTLED: Readonly<Record<Pace | 'scene', number>> = { live: 0, calm: 120, scene: 300 }

type Queue = { readonly add: (run: () => void) => void; readonly drop: (run: () => void) => void }

function queueOf(settled: number): Queue {
  const waiting = new Set<() => void>()
  const planned: { timer?: number | undefined } = {}
  const runAll = () => {
    planned.timer = undefined
    const runs = [...waiting]
    waiting.clear()
    for (const run of runs) run()
  }
  return {
    add: (run) => {
      waiting.add(run)
      if (settled > 0) window.clearTimeout(planned.timer)
      else if (planned.timer !== undefined) return
      planned.timer = window.setTimeout(runAll, settled)
    },
    drop: (run) => waiting.delete(run),
  }
}

const QUEUES = { live: queueOf(SETTLED.live), calm: queueOf(SETTLED.calm), scene: queueOf(SETTLED.scene) }

function withAncestors(element: HTMLElement): readonly HTMLElement[] {
  return element.parentElement ? [element, ...withAncestors(element.parentElement)] : [element]
}

function watchColors(hosts: readonly HTMLElement[], pace: Pace, run: () => void): () => void {
  const watcher = new MutationObserver(() => QUEUES[pace].add(run))
  for (const element of new Set(hosts.flatMap(withAncestors))) watcher.observe(element, WATCHED)
  QUEUES.live.add(run)
  return () => {
    watcher.disconnect()
    QUEUES.live.drop(run)
    QUEUES[pace].drop(run)
  }
}

export function useColorReading<T>(host: RefObject<HTMLElement | null>, read: Read<T>, pace: Pace = 'live'): T | undefined {
  const [reading, setReading] = useState<T>()

  useEffect(() => {
    const element = host.current
    if (!element) return
    return watchColors([element], pace, () => setReading(read(element)))
  }, [host, read, pace])

  return reading
}

export type BothModesOptions = { readonly pace?: Pace; readonly accent?: Choices['accent'] }

export function useBothModes<T>(read: Read<T>, { pace = 'live', accent }: BothModesOptions = {}): readonly [probes: ReactNode, readings: Readonly<Record<Mode, T>> | undefined] {
  const light = useRef<HTMLDivElement>(null)
  const dark = useRef<HTMLDivElement>(null)
  const [readings, setReadings] = useState<Readonly<Record<Mode, T>>>()

  useEffect(() => {
    const [bright, dim] = [light.current, dark.current]
    if (!bright || !dim) return
    return watchColors([bright, dim], pace, () => setReadings({ light: read(bright), dark: read(dim) }))
  }, [read, pace])

  const probes = (
    <>
      <ColorScope ref={light} mode="light" accent={accent} hidden />
      <ColorScope ref={dark} mode="dark" accent={accent} hidden />
    </>
  )
  return [probes, readings]
}

export function useAccentShare(host: RefObject<HTMLElement | null>): number | undefined {
  const [share, setShare] = useState<number>()

  useEffect(() => {
    const element = host.current
    if (!element) return
    const run = () => setShare(accentShare(element))
    const again = () => QUEUES.scene.add(run)
    const watcher = new MutationObserver(again)
    const resized = new ResizeObserver(again)
    for (const ancestor of withAncestors(element)) watcher.observe(ancestor, WATCHED)
    watcher.observe(element, { attributes: true, subtree: true })
    resized.observe(element)
    return () => {
      watcher.disconnect()
      resized.disconnect()
      QUEUES.scene.drop(run)
    }
  }, [host])

  return share
}

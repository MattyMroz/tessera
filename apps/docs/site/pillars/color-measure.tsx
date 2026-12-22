'use client'

import { distance, linearOfBytes, type Linear } from '@mattymroz/tessera/theme/color-math'
import { comparisonsOf, differenceOf, type ColorPair } from '@mattymroz/tessera/theme/color-spec'
import type { Choices } from '@mattymroz/tessera/theme/theme'
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { ColorScope, type Mode } from './color-scope'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Difference = { readonly value: number; readonly on: string }

export type Differences = ReadonlyMap<string, Difference>

type Read<T> = (probe: HTMLElement) => T

// ── Paint ─────────────────────────────────────────────────────────────────────

type Shelf = { readonly element: HTMLElement; readonly samples: Map<string, HTMLElement> }

const PIXEL = [0, 0, 1, 1] as const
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
  const { element, samples } = shelves.get(host) ?? { element: host.ownerDocument.createElement('div'), samples: new Map<string, HTMLElement>() }
  element.hidden = true
  if (element.parentElement !== host) host.append(element)
  const shelf = { element, samples }
  shelves.set(host, shelf)
  return shelf
}

function samplesIn(host: HTMLElement, layers: Iterable<string>): readonly (readonly [layer: string, sample: HTMLElement])[] {
  const { element, samples } = shelfIn(host)
  return Array.from(layers, (layer) => {
    const sample = samples.get(layer) ?? host.ownerDocument.createElement('i')
    if (!samples.has(layer)) {
      sample.style.backgroundColor = layer
      element.append(sample)
      samples.set(layer, sample)
    }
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

export function differencesIn(probe: HTMLElement, pairs: readonly ColorPair[]): Differences {
  const comparisons = pairs.flatMap((pair) => comparisonsOf(pair).map((comparison) => ({ ...comparison, pair })))
  const paints = paintsIn(probe, comparisons.flatMap(({ front, ground }) => [front, ground]))
  const lowest = new Map<string, Difference>()
  for (const [index, { pair, on }] of comparisons.entries()) {
    const [front, ground] = [paints[index * 2], paints[index * 2 + 1]]
    if (!front || !ground) continue
    const value = differenceOf(pair.kind, front, ground)
    if (value < (lowest.get(pair.name)?.value ?? Infinity)) lowest.set(pair.name, { value, on })
  }
  return lowest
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

function strengthIn(probe: HTMLElement): (color: string) => number {
  const brush = brushOf(probe.ownerDocument)
  const [accent = [0, 0, 0]] = paintsIn(probe, [['var(--ts-color-tint)']])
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

export function accentShare(probe: HTMLElement): number {
  const scene = probe.parentElement
  if (!scene) return 0
  const strengthOf = strengthIn(probe)
  const inked = (element: Element, seen: number, frame: Box): number => {
    const style = getComputedStyle(element)
    const own = seen * Number(style.opacity)
    if (own === 0 || style.display === 'none' || style.visibility === 'hidden') return 0
    const box = common(element.getBoundingClientRect(), frame)
    const plate = Math.max(strengthOf(style.backgroundColor), strengthOf(getComputedStyle(element, '::before').backgroundColor))
    const inside = style.overflowX === 'visible' ? frame : box
    return Array.from(element.children).reduce((sum, child) => sum + inked(child, own, inside), areaOf(box) * plate * own)
  }
  const frame = scene.getBoundingClientRect()
  return inked(scene, 1, frame) / areaOf(frame)
}

// ── Words ─────────────────────────────────────────────────────────────────────

export function shownRatio(contrast: number): string {
  const digits = contrast >= 10 ? 0 : contrast >= 2 ? 1 : 2
  return `${(Math.floor(contrast * 10 ** digits) / 10 ** digits).toFixed(digits)}:1`
}

export function shownPoints(step: number): string {
  return (Math.floor(step * 1000) / 10).toFixed(1)
}

export function shownShare(share: number): string {
  return `${(share * 100).toFixed(1)}%`
}

// ── Readings ──────────────────────────────────────────────────────────────────

const WATCHED = { attributeFilter: ['data-mode', 'data-accent', 'data-neutral', 'style'] }

type Queue = { readonly add: (run: () => void, wait?: number) => void; readonly drop: (run: () => void) => void }

function queueOf(settled: number): Queue {
  const waiting = new Set<() => void>()
  const timer = { id: 0 }
  return {
    add: (run, wait = settled) => {
      waiting.add(run)
      window.clearTimeout(timer.id)
      timer.id = window.setTimeout(() => {
        const runs = [...waiting]
        waiting.clear()
        for (const next of runs) next()
      }, wait)
    },
    drop: (run) => waiting.delete(run),
  }
}

const COLORS = queueOf(120)
const MOVES = queueOf(300)

function withAncestors(element: HTMLElement): readonly HTMLElement[] {
  return element.parentElement ? [element, ...withAncestors(element.parentElement)] : [element]
}

function watchColors(probes: readonly HTMLElement[], run: () => void): () => void {
  const watcher = new MutationObserver(() => COLORS.add(run))
  for (const element of new Set(probes.flatMap(withAncestors))) watcher.observe(element, WATCHED)
  COLORS.add(run, 0)
  return () => {
    watcher.disconnect()
    COLORS.drop(run)
  }
}

function watchScene(probe: HTMLElement, run: () => void): () => void {
  const again = () => MOVES.add(run)
  const watcher = new MutationObserver(again)
  const resized = new ResizeObserver(again)
  for (const element of withAncestors(probe)) watcher.observe(element, WATCHED)
  if (probe.parentElement) {
    watcher.observe(probe.parentElement, { attributes: true, subtree: true })
    resized.observe(probe.parentElement)
  }
  return () => {
    watcher.disconnect()
    resized.disconnect()
    MOVES.drop(run)
  }
}

export function useColorProbe<T>(read: Read<T>): readonly [probe: ReactNode, reading: T | undefined] {
  const probe = useRef<HTMLSpanElement>(null)
  const [reading, setReading] = useState<T>()

  useEffect(() => {
    const element = probe.current
    if (!element) return
    return watchColors([element], () => setReading(read(element)))
  }, [read])

  return [<span key="probe" ref={probe} hidden />, reading]
}

export function useAccentShare(): readonly [probe: ReactNode, share: number | undefined] {
  const probe = useRef<HTMLSpanElement>(null)
  const [share, setShare] = useState<number>()

  useEffect(() => {
    const element = probe.current
    if (!element) return
    return watchScene(element, () => setShare(accentShare(element)))
  }, [])

  return [<span key="probe" ref={probe} hidden />, share]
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

export function useBothModes<T>(read: Read<T>, accent?: Choices['accent']): readonly [probes: ReactNode, readings: Readonly<Record<Mode, T>> | undefined] {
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
      <ColorScope ref={light} mode="light" accent={accent} hidden />
      <ColorScope ref={dark} mode="dark" accent={accent} hidden />
    </>
  )
  return [probes, readings]
}

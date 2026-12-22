'use client'

import { hexOf, linearOfBytes } from '@mattymroz/tessera/theme/color-math'
import { mangashift } from '@mattymroz/tessera/theme/mangashift'
import type { THEME_CONFIG } from '@mattymroz/tessera/theme/theme'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { OptionSwitch } from './option-switch'

// ── Types ─────────────────────────────────────────────────────────────────────

export type ScopedAxis = (typeof THEME_CONFIG.subtreeAxes)[number]

export type AxisSwitch = { readonly axis: ScopedAxis; readonly label: string; readonly titles: Readonly<Record<string, string>> }

// ── Readings ──────────────────────────────────────────────────────────────────

const LONG_FRACTION = /-?\d*\.\d{3,}/g
const SHARE = /^-?[\d.]+(?:em)?$/
const NO_ZERO = /^(-?)\./
const PIXELS = /^(-?[\d.]+)px$/
const SECONDS = /^(-?[\d.]+)s$/
const COLOR = /^(?:rgba?|lab|lch|oklab|oklch|color)\([^()]*\)$/
const RGB = /^rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)$/

function paintOf(color: string): readonly [bytes: readonly number[], alpha: number] {
  const [, red, green, blue, alpha] = RGB.exec(color) ?? []
  if (red !== undefined) return [[Number(red), Number(green), Number(blue)], Number(alpha ?? 1)]
  const brush = document.createElement('canvas').getContext('2d')
  if (!brush) return [[], 1]
  brush.fillStyle = color
  brush.fillRect(0, 0, 1, 1)
  const [r = 0, g = 0, b = 0, a = 0] = brush.getImageData(0, 0, 1, 1).data
  return [[r, g, b], a / 255]
}

function shownColor(color: string): string {
  const [bytes, alpha] = paintOf(color)
  const hex = hexOf(linearOfBytes(bytes))
  return alpha === 1 ? hex : `${hex}, ${Math.round(alpha * 100)}%`
}

export function shownValue(computed: string): string {
  const exact = computed.trim()
  if (COLOR.test(exact)) return shownColor(exact)
  if (SHARE.test(exact)) return exact.replace(NO_ZERO, '$10.')
  const short = exact.replace(LONG_FRACTION, (number) => String(Number(Number(number).toFixed(2))))
  const pixels = PIXELS.exec(short)?.[1]
  if (pixels !== undefined) return `${pixels} px`
  const seconds = SECONDS.exec(short)?.[1]
  return seconds === undefined ? short : `${Math.round(Number(seconds) * 1000)} ms`
}

function readInto(host: HTMLElement): void {
  const samples = new Map(Array.from(host.querySelectorAll<HTMLElement>('[data-value]'), (sample) => [sample.dataset.value, sample]))
  const readings = Array.from(host.querySelectorAll<HTMLElement>('[data-shown]'), (cell) => {
    const sample = samples.get(cell.dataset.shown)
    return [cell, sample ? shownValue(getComputedStyle(sample).getPropertyValue(sample.dataset.read ?? '')) : ''] as const
  })
  for (const [cell, reading] of readings) cell.textContent = reading
}

// ── Reader ────────────────────────────────────────────────────────────────────

export function ValueReader({ at, children }: { readonly at?: AxisSwitch; readonly children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null)
  const { choices } = useTheme(mangashift)
  const [own, setOwn] = useState<string>()

  useEffect(() => {
    const list = host.current
    if (!list) return
    const read = () => readInto(list)
    const watcher = new MutationObserver(read)
    watcher.observe(document.documentElement, { attributes: true })
    watcher.observe(list, { attributes: true })
    read()
    void document.fonts.ready.then(read)
    return () => watcher.disconnect()
  }, [])

  return (
    <div className="flex flex-col gap-card">
      {at !== undefined && <OptionSwitch label={at.label} options={at.titles} value={own ?? choices[at.axis]} onValueChange={setOwn} />}
      <div ref={host} className="@container flex flex-col gap-8" {...(at !== undefined && own !== undefined ? { [`data-${at.axis}`]: own } : {})}>
        {children}
      </div>
    </div>
  )
}

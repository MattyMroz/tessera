'use client'

import { mangashift } from '@mattymroz/tessera/theme/mangashift'
import { THEME_CONFIG } from '@mattymroz/tessera/theme/theme'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useEffect, useRef, useState, type ReactNode } from 'react'

// ── Types ─────────────────────────────────────────────────────────────────────

export type ScopedAxis = (typeof THEME_CONFIG.subtreeAxes)[number]

export type AxisSwitch = { readonly axis: ScopedAxis; readonly label: string; readonly titles: Readonly<Record<string, string>> }

// ── Readings ──────────────────────────────────────────────────────────────────

const LONG_FRACTION = /-?\d*\.\d{3,}/g
const PIXELS = /^(-?[\d.]+)px$/
const SECONDS = /^(-?[\d.]+)s$/

export function shownValue(computed: string): string {
  const short = computed.trim().replace(LONG_FRACTION, (number) => String(Number(Number(number).toFixed(2))))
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
      {at !== undefined && (
        <ToggleGroup aria-label={at.label} value={own ?? choices[at.axis]} onValueChange={setOwn}>
          {THEME_CONFIG.axes[at.axis].map((value) => (
            <ToggleGroupItem key={value} value={value}>
              {at.titles[value]}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}
      <div ref={host} className="@container flex flex-col gap-8" {...(at !== undefined && own !== undefined ? { [`data-${at.axis}`]: own } : {})}>
        {children}
      </div>
    </div>
  )
}

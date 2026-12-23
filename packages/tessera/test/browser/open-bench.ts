import type { JSHandle, Page } from '@playwright/test'
import type { Bench } from './bench/bench'
import { waitForStage } from './open'

export type WithBench = Window & { readonly bench?: Bench }

export type Setting = {
  readonly change?: string
  readonly dir?: 'ltr' | 'rtl'
  readonly island?: 'ltr' | 'rtl'
  readonly plain?: 'yes'
  readonly mode?: 'light' | 'dark'
  readonly motion?: 'on' | 'off'
}

export async function openBench(page: Page, of: string, setting: Setting = {}): Promise<void> {
  await page.goto(`/?${new URLSearchParams({ demo: 'bench/Bench', of, ...setting })}`)
  await waitForStage(page)
}

export async function onBench(page: Page): Promise<JSHandle<Bench>> {
  return page.evaluateHandle(() => {
    const { bench }: WithBench = window
    if (!bench) throw new Error('This page has no bench')
    return bench
  })
}

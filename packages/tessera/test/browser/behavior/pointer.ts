import type { Page } from '@playwright/test'

export type PointerChange = { readonly buttons?: number; readonly button?: number }

export async function sendPointer(page: Page, type: 'pointercancel' | 'pointermove', change: PointerChange): Promise<void> {
  await page.evaluate(
    ([name, init]) => document.dispatchEvent(new PointerEvent(name, { ...init, pointerId: Number(document.body.dataset.pointer) })),
    [type, change] as const,
  )
}

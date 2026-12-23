import { test as base, type Page } from '@playwright/test'

export type Finger = {
  readonly down: (x: number, y: number) => Promise<void>
  readonly move: (x: number, y: number) => Promise<void>
  readonly up: () => Promise<void>
}

export type Phone = { readonly page: Page; readonly finger: Finger }

export const test = base.extend<{ phone: Phone }>({
  phone: async ({ browser }, give) => {
    const context = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 800, height: 600 } })
    const page = await context.newPage()
    const session = await context.newCDPSession(page)
    const touch = async (type: 'touchStart' | 'touchMove' | 'touchEnd', touchPoints: { x: number; y: number }[]): Promise<void> => {
      await session.send('Input.dispatchTouchEvent', { type, touchPoints })
    }
    await give({
      page,
      finger: {
        down: (x, y) => touch('touchStart', [{ x, y }]),
        move: (x, y) => touch('touchMove', [{ x, y }]),
        up: () => touch('touchEnd', []),
      },
    })
    await context.close()
  },
})

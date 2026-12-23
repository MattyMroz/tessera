import type { Page } from '@playwright/test'

type Step = { readonly action: string; readonly value: string }

export function readSteps(list: string): Step[] {
  return list
    .split(';')
    .filter(Boolean)
    .map((step) => {
      const middle = step.indexOf('=')
      return { action: step.slice(0, middle), value: step.slice(middle + 1) }
    })
}

export async function actOn(page: Page, { action, value }: Step): Promise<void> {
  if (action === 'key') return page.keyboard.press(value)
  if (action === 'type') return page.keyboard.type(value)
  if (action === 'wait') return page.waitForTimeout(Number(value))
  const target = page.locator(value).first()
  if (action === 'click') return target.click()
  if (action === 'context') return target.click({ button: 'right' })
  if (action === 'hover') return target.hover()
  if (action === 'focus') return target.focus()
  if (action !== 'press') throw new Error(`Unknown action: ${action}`)
  await target.hover()
  await page.mouse.down()
}

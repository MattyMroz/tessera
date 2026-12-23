import type { Page } from '@playwright/test'

type WithMirror = Window & { readonly takeMirrorAway?: () => void }

export async function readFromStart<Read>(page: Page, read: () => Promise<Read>): Promise<Read> {
  const isMirrored = await page.evaluate(mirrorBoxes)
  const given = await read()
  if (isMirrored) {
    await page.evaluate(() => {
      const { takeMirrorAway }: WithMirror = window
      takeMirrorAway?.()
    })
  }
  return given
}

async function mirrorBoxes(): Promise<boolean> {
  if (getComputedStyle(document.documentElement).direction !== 'rtl') return false
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  const elements = Object.getOwnPropertyDescriptor(Element.prototype, 'getBoundingClientRect') ?? {}
  const ranges = Object.getOwnPropertyDescriptor(Range.prototype, 'getBoundingClientRect') ?? {}
  const mirror = (own: PropertyDescriptor): PropertyDescriptor => ({
    ...own,
    value(this: Element | Range) {
      const read: unknown = own.value
      const box: unknown = typeof read === 'function' ? Reflect.apply(read, this, []) : undefined
      if (!(box instanceof DOMRect)) throw new Error('The browser gave no box')
      return new DOMRect(innerWidth - box.right, box.y, box.width, box.height)
    },
  })
  Object.defineProperty(Element.prototype, 'getBoundingClientRect', mirror(elements))
  Object.defineProperty(Range.prototype, 'getBoundingClientRect', mirror(ranges))
  Object.assign(window, {
    takeMirrorAway() {
      Object.defineProperty(Element.prototype, 'getBoundingClientRect', elements)
      Object.defineProperty(Range.prototype, 'getBoundingClientRect', ranges)
    },
  })
  return true
}

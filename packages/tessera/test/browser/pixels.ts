import type { Page } from '@playwright/test'
import type { Color } from './pillar-values'

export type Point = { readonly x: number; readonly y: number }

export async function readPixels(page: Page, points: readonly Point[]): Promise<Color[]> {
  const picture = await page.screenshot({ fullPage: true })
  return page.evaluate(sampleColors, { data: picture.toString('base64'), points })
}

async function sampleColors({ data, points }: { readonly data: string; readonly points: readonly Point[] }): Promise<Color[]> {
  const image = new Image()
  image.src = `data:image/png;base64,${data}`
  await image.decode()
  const context = Object.assign(document.createElement('canvas'), { width: image.width, height: image.height }).getContext('2d')
  if (!context) throw new Error('The browser gives no canvas')
  context.drawImage(image, 0, 0)
  return points.map(({ x, y }) => {
    const [red = 0, green = 0, blue = 0, alpha = 0] = context.getImageData(Math.floor(x * devicePixelRatio), Math.floor(y * devicePixelRatio), 1, 1).data
    return [red / 255, green / 255, blue / 255, alpha / 255]
  })
}

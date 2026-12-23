import type { Page } from '@playwright/test'
import { round } from './findings'
import { colorAt, takePicture, type Picture } from './picture'

type Gap = { readonly side: number; readonly corner: number }

type Walk = { readonly from: readonly [x: number, y: number]; readonly step: readonly [x: number, y: number]; readonly length: number }

const HALF = 0.5

export async function readGaps(page: Page): Promise<Gap[]> {
  const boxes = await page.locator('main > [data-block]').evaluateAll((hosts) =>
    hosts.map((host) => {
      const { x, y, width, height } = host.getBoundingClientRect()
      return { x, y, width, height }
    }),
  )
  const scale = await page.evaluate(() => devicePixelRatio)
  const picture = await takePicture(page)
  return boxes.map(({ x, y, width, height }) => {
    const [left, top] = [Math.round(x * scale), Math.round(y * scale)]
    const across = Math.round((x + width / 2) * scale)
    const length = Math.round((height * scale) / 3)
    const side = findGap(picture, { from: [across, top - 4], step: [0, 1], length })
    const corner = findGap(picture, { from: [left - 4, top - 4], step: [1, 1], length })
    return { side: round(side / scale), corner: round((corner * Math.SQRT2) / scale) }
  })
}

function findGap(picture: Picture, { from: [x, y], step: [right, down], length }: Walk): number {
  const lights = Array.from({ length }, (_, index) => {
    const [red, green, blue] = colorAt(picture, x + index * right, y + index * down)
    return (red + green + blue) / 3
  })
  const outside = lights.findIndex((light) => light < HALF)
  const inside = lights.findIndex((light, index) => index > outside && light >= HALF)
  if (outside < 1 || inside < 1) throw new Error('There is no gap between two edges to measure')
  return crossingAt(lights, inside) - crossingAt(lights, outside)
}

function crossingAt(lights: readonly number[], index: number): number {
  const [before = 0, after = 0] = lights.slice(index - 1, index + 1)
  return index - 1 + (HALF - before) / (after - before)
}

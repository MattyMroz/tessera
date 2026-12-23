import { inflateSync } from 'node:zlib'
import type { Locator, Page } from '@playwright/test'
import type { Color } from './pillar-values'

export type Point = { readonly x: number; readonly y: number }

export type Box = Point & { readonly width: number; readonly height: number }

export type Picture = {
  readonly width: number
  readonly height: number
  readonly channels: number
  readonly bytes: Uint8Array
}

type Rows = Omit<Picture, 'bytes'> & { readonly raw: Uint8Array }

const PART_OF_CHEVRON = 1 / 8
const SIGNATURE = 8
const FRAME = 12
const CHANNELS_OF_KIND: Readonly<Record<number, number>> = { 2: 3, 6: 4 }

export async function takePicture(page: Page, clip?: Box): Promise<Picture> {
  return readPicture(await page.screenshot(clip ? { clip } : { fullPage: true }))
}

export async function readPixels(page: Page, points: readonly Point[]): Promise<Color[]> {
  const scale = await page.evaluate(() => devicePixelRatio)
  const picture = await takePicture(page)
  return points.map(({ x, y }) => colorAt(picture, Math.floor(x * scale), Math.floor(y * scale)))
}

export async function readTip(page: Page, chevron: Locator): Promise<'left' | 'right' | undefined> {
  const box = await chevron.boundingBox()
  if (!box) throw new Error('No chevron is drawn')
  const [middle, row, reach] = [box.x + box.width / 2, box.y + box.height / 2, box.width * PART_OF_CHEVRON]
  const points = [{ x: box.x + 1, y: box.y + 1 }, { x: middle - reach, y: row }, { x: middle + reach, y: row }]
  const [ground, left, right] = (await readPixels(page, points)).map(String)
  if ((left === ground) === (right === ground)) return undefined
  return left === ground ? 'right' : 'left'
}

export function colorAt({ width, height, channels, bytes }: Picture, x: number, y: number): Color {
  if (x < 0 || y < 0 || x >= width || y >= height) throw new Error(`The point ${x}, ${y} lies outside a picture of ${width} by ${height}`)
  const [red = 0, green = 0, blue = 0, alpha = 255] = bytes.subarray((y * width + x) * channels, (y * width + x + 1) * channels)
  return [red / 255, green / 255, blue / 255, alpha / 255]
}

export function readPicture(png: Buffer): Picture {
  const parts: Uint8Array[] = []
  let head: Uint8Array = new Uint8Array()
  for (let at = SIGNATURE; at < png.length; at += FRAME + png.readUInt32BE(at)) {
    const data = png.subarray(at + 8, at + 8 + png.readUInt32BE(at))
    const kind = png.toString('latin1', at + 4, at + 8)
    if (kind === 'IHDR') head = data
    if (kind === 'IDAT') parts.push(data)
  }
  const size = Buffer.from(head)
  const channels = CHANNELS_OF_KIND[size[9] ?? 0]
  if (channels === undefined || size[8] !== 8) throw new Error('The browser gave a picture this test cannot read')
  const [width, height] = [size.readUInt32BE(0), size.readUInt32BE(4)]
  return { width, height, channels, bytes: undoFilters({ width, height, channels, raw: inflateSync(Buffer.concat(parts)) }) }
}

function undoFilters({ width, height, channels, raw }: Rows): Uint8Array {
  const stride = width * channels
  const bytes = new Uint8Array(stride * height)
  for (let y = 0; y < height; y += 1) {
    const from = y * (stride + 1)
    const to = y * stride
    const filter = raw[from] ?? 0
    for (let x = 0; x < stride; x += 1) {
      const left = x < channels ? 0 : (bytes[to + x - channels] ?? 0)
      const up = y === 0 ? 0 : (bytes[to + x - stride] ?? 0)
      const corner = x < channels || y === 0 ? 0 : (bytes[to + x - stride - channels] ?? 0)
      bytes[to + x] = (raw[from + 1 + x] ?? 0) + guess(filter, left, up, corner)
    }
  }
  return bytes
}

function guess(filter: number, left: number, up: number, corner: number): number {
  if (filter === 0) return 0
  if (filter === 1) return left
  if (filter === 2) return up
  if (filter === 3) return (left + up) >> 1
  const [toLeft, toUp, toCorner] = [Math.abs(up - corner), Math.abs(left - corner), Math.abs(left + up - 2 * corner)]
  if (toLeft <= toUp && toLeft <= toCorner) return left
  return toUp <= toCorner ? up : corner
}

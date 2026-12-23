import { test as base, type BrowserContextOptions, type Page } from '@playwright/test'

type Shot = { readonly at: number; readonly picture: string }

export type Run = readonly [start: number, end: number]

export type Line = { readonly selector: string; readonly axis: 'x' | 'y'; readonly paint: 'red' | 'blue' }

export type Film = readonly (readonly Run[])[]

const SCREEN = ['--force-device-scale-factor=1.25', '--window-size=640,560']
const BEFORE = 120
const AFTER = 450

export const test = base.extend<{ filmed: Page }>({
  filmed: async ({ playwright }, show) => {
    const browser = await playwright.chromium.launch({ channel: 'chromium', args: SCREEN })
    const options: BrowserContextOptions = { viewport: null }
    Reflect.set(options, 'deviceScaleFactor', undefined)
    const context = await browser.newContext(options)
    await show(await context.newPage())
    await browser.close()
  },
})

export async function takeFilm(page: Page, line: Line, action: () => Promise<unknown>): Promise<Film> {
  const session = await page.context().newCDPSession(page)
  const shots: Shot[] = []
  session.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
    shots.push({ at: metadata.timestamp ?? 0, picture: data })
    session.send('Page.screencastFrameAck', { sessionId }).catch(() => undefined)
  })
  await page.screenshot()
  await session.send('Page.startScreencast', { format: 'png', everyNthFrame: 1 })
  await page.waitForTimeout(BEFORE)
  shots.splice(0, shots.length - 1)
  await action()
  await page.waitForTimeout(AFTER)
  await session.send('Page.stopScreencast')
  await session.detach()
  return page.evaluate(findRuns, { pictures: shots.map(({ picture }) => picture), ...line })
}

async function findRuns({ pictures, selector, axis, paint }: Line & { readonly pictures: readonly string[] }): Promise<Film> {
  const host = document.querySelector(selector)?.getBoundingClientRect()
  const canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  if (!host || !canvas) throw new Error(`Nothing to look at in ${selector}`)
  const film: Film[number][] = []
  for (const picture of pictures) {
    const image = await createImageBitmap(await (await fetch(`data:image/png;base64,${picture}`)).blob())
    const zoom = image.width / innerWidth
    const [across, down] = [Math.round(host.width * zoom), Math.round(host.height * zoom)]
    Object.assign(canvas.canvas, axis === 'x' ? { width: across, height: 1 } : { width: 1, height: down })
    const [left, top] = [Math.round(host.left * zoom), Math.round(host.top * zoom)]
    canvas.drawImage(image, axis === 'x' ? -left : -left - Math.round(across / 2), axis === 'x' ? -top - Math.round(down / 2) : -top)
    const { data } = canvas.getImageData(0, 0, canvas.canvas.width, canvas.canvas.height)
    const runs: [number, number][] = []
    for (let at = 0; at < data.length / 4; at += 1) {
      const [red = 0, green = 0, blue = 0] = data.subarray(at * 4)
      const hit = paint === 'red' ? red > 190 && green < 110 && blue < 110 : blue > 190 && red < 110 && green < 110
      const last = runs.at(-1)
      if (hit && last?.[1] === at) last[1] = at + 1
      else if (hit) runs.push([at, at + 1])
    }
    film.push(runs)
  }
  return film
}

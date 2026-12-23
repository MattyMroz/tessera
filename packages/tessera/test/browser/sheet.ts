import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { chromium, webkit, type Page } from '@playwright/test'
import { waitForStage } from './open'
import { startHarness } from './serve'
import { actOn, readSteps } from './sheet-actions'

const HELP = `bun --conditions=source test/browser/sheet.ts --out=<file.png> --demo=button,card/Preview
  --modes=light,dark --sizes=sm,md,lg,xl --corners=full,lg,md,sm,none --accents=ink,blue --dirs=ltr,rtl --widths=900
  --scale=1.5            screen scale
  --browser=webkit       default: chromium
  --touch                a finger instead of a mouse
  --do="click=<selector>;hover=<selector>;press=<selector>;focus=<selector>;key=ArrowDown;wait=300"
  --eval="<javascript>"  prints the value in every variant
  --clip=<selector>      picture of one place instead of the whole page
  --columns=2 --from=dist`

const AFTER_ACTIONS = 400
const TALLEST = 6000
const ROOM_FOR_POPUPS = 280

const { values } = parseArgs({
  options: {
    out: { type: 'string' },
    demo: { type: 'string' },
    modes: { type: 'string', default: 'light' },
    sizes: { type: 'string', default: 'md' },
    corners: { type: 'string', default: 'full' },
    accents: { type: 'string', default: 'ink' },
    dirs: { type: 'string', default: 'ltr' },
    widths: { type: 'string', default: '900' },
    scale: { type: 'string', default: '1.5' },
    browser: { type: 'string', default: 'chromium' },
    touch: { type: 'boolean', default: false },
    do: { type: 'string', default: '' },
    eval: { type: 'string' },
    clip: { type: 'string' },
    columns: { type: 'string', default: '2' },
    from: { type: 'string', default: 'src' },
  },
})

type Variant = { readonly width: number; readonly axes: Readonly<Record<string, string>> }

function listVariants(): Variant[] {
  const choices = { corners: values.corners, size: values.sizes, accent: values.accents, dir: values.dirs, mode: values.modes }
  const all = Object.entries(choices).reduce<Readonly<Record<string, string>>[]>(
    (variants, [axis, list]) => variants.flatMap((variant) => list.split(',').map((value) => ({ ...variant, [axis]: value }))),
    [{}],
  )
  return values.widths.split(',').flatMap((width) => all.map((axes) => ({ width: Number(width), axes })))
}

async function takePicture(page: Page, origin: string, { width, axes }: Variant): Promise<Buffer> {
  await page.setViewportSize({ width, height: 700 })
  await page.goto(`${origin}?${new URLSearchParams({ demo: values.demo ?? '', ...axes })}`)
  await waitForStage(page)
  const height = await page.locator('#root').evaluate((element) => Math.ceil(element.getBoundingClientRect().height))
  await page.setViewportSize({ width, height: Math.min(height + (values.do ? ROOM_FOR_POPUPS : 0), TALLEST) })
  const steps = readSteps(values.do)
  for (const step of steps) await actOn(page, step)
  if (steps.length > 0) await page.waitForTimeout(AFTER_ACTIONS)
  if (values.eval) process.stdout.write(`${Object.values(axes).join(' ')}: ${JSON.stringify(await page.evaluate(values.eval))}\n`)
  return values.clip ? page.locator(values.clip).first().screenshot() : page.screenshot({ fullPage: true })
}

function writeSheet(figures: readonly string[]): string {
  const columns = Math.min(Number(values.columns), figures.length)
  return `<style>body{margin:0;padding:12px;background:#8a8a90;color:#fff;font:14px system-ui;width:max-content;display:grid;grid-template-columns:repeat(${columns},max-content);gap:12px}figure{margin:0}img{display:block}</style>${figures.join('')}`
}

async function drawSheet(out: string): Promise<number> {
  const server = await startHarness({ port: 0, from: values.from === 'dist' ? 'dist' : 'src' })
  const browser = await (values.browser === 'webkit' ? webkit.launch() : chromium.launch({ channel: 'chromium' }))
  const problems = new Set<string>()
  const page = await browser.newPage({ deviceScaleFactor: Number(values.scale), hasTouch: values.touch, isMobile: values.touch })
  page.on('pageerror', (error) => problems.add(String(error)))
  page.on('console', (message) => message.type() === 'error' && problems.add(message.text()))
  const figures: string[] = []
  for (const variant of listVariants()) {
    const picture = await takePicture(page, String(server.url), variant)
    figures.push(`<figure><figcaption>${variant.width} ${Object.values(variant.axes).join(' ')}</figcaption><img src="data:image/png;base64,${picture.toString('base64')}"></figure>`)
  }
  const sheet = await browser.newPage()
  await sheet.setContent(writeSheet(figures))
  await sheet.locator('body').screenshot({ path: out })
  await browser.close()
  await server.stop(true)
  process.stdout.write([...problems].map((problem) => `${problem.slice(0, 300)}\n`).join(''))
  process.stdout.write(`${out}: ${figures.length} variants, ${problems.size} errors\n`)
  return problems.size > 0 ? 1 : 0
}

if (!values.out || !values.demo) process.stdout.write(`${HELP}\n`)
else process.exitCode = await drawSheet(resolve(values.out))

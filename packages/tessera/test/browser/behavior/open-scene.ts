import { resolve, sep } from 'node:path'
import type { Page } from '@playwright/test'
import { rolldown, type Plugin } from 'rolldown'

const PACKAGE = resolve(import.meta.dirname, '../../..')
const SOURCES = `${resolve(PACKAGE, 'src')}${sep}`
const BUILT = `${resolve(PACKAGE, 'dist')}${sep}`

const USE_CLIENT = 'MODULE_LEVEL_DIRECTIVE'

const bundles = new Map<string, Promise<string>>()

const readBuiltPackage: Plugin = {
  name: 'read-built-package',
  async resolveId(source, importer) {
    const found = await this.resolve(source, importer, { skipSelf: true })
    return found?.id.startsWith(SOURCES) ? found.id.replace(SOURCES, BUILT).replace(/\.tsx?$/, '.js') : null
  },
}

async function bundleScene(name: string): Promise<string> {
  const bundle = await rolldown({
    input: resolve(import.meta.dirname, `${name}.scene.tsx`),
    platform: 'browser',
    transform: { define: { 'process.env.NODE_ENV': JSON.stringify('development') } },
    plugins: process.env.HARNESS_FROM === 'dist' ? [readBuiltPackage] : [],
    onLog: (level, log, report) => log.code === USE_CLIENT || report(level, log),
  })
  const { output } = await bundle.generate({ format: 'iife' })
  await bundle.close()
  return output[0].code
}

export type SceneAxes = Readonly<Record<string, string>>

export async function openScene(page: Page, name: string, axes: SceneAxes = {}): Promise<void> {
  const problems: string[] = []
  page.on('pageerror', (error) => problems.push(String(error)))
  const code = bundles.get(name) ?? bundleScene(name)
  bundles.set(name, code)
  const attributes = Object.entries(axes).map(([axis, value]) => `${axis === 'dir' ? '' : 'data-'}${axis}="${value}"`)
  await page.setContent(`<!doctype html><html lang="en" ${attributes.join(' ')}><head><title>${name}</title></head><body></body></html>`)
  await page.addScriptTag({ content: await code })
  await page.evaluate(async () => {
    for (let frame = 0; frame < 2; frame += 1) await new Promise((resolve) => requestAnimationFrame(resolve))
  })
  if (problems.length > 0) throw new Error(`The scene did not start: ${problems.join(' | ')}`)
}

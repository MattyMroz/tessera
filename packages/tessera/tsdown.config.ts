import { existsSync, mkdirSync, readdirSync, readFileSync, utimesSync, watch as watchFolder, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import babel from '@rolldown/plugin-babel'
import reactCompiler from 'babel-plugin-react-compiler'
import { defineConfig } from 'tsdown'

const ROOT = 'src'
const OUT = 'dist'
const STYLE_FOLDERS = ['pillars', 'recipes', 'components', 'styles']
const SOURCE = /\.tsx?$/
const TEST = /\.test\.tsx?$/
const CONFIG = 'tsdown.config.ts'
const WRITE_SETTLED = 40
const STOP = Symbol.for('tessera.stop-following-sources')

function sortedEntries(cwd: string): string[] {
  return readdirSync(resolve(cwd, ROOT), { recursive: true, encoding: 'utf8' })
    .map((file) => `${ROOT}/${file.replaceAll('\\', '/')}`)
    .filter((file) => SOURCE.test(file) && !TEST.test(file))
    .toSorted()
}

function styleFiles(cwd: string): string[] {
  return STYLE_FOLDERS.filter((folder) => existsSync(resolve(cwd, ROOT, folder))).flatMap((folder) =>
    readdirSync(resolve(cwd, ROOT, folder), { recursive: true, encoding: 'utf8' })
      .filter((file) => file.endsWith('.css'))
      .map((file) => `${folder}/${file}`),
  )
}

function writeChangedStyles(cwd: string): void {
  for (const file of styleFiles(cwd)) {
    const css = readFileSync(resolve(cwd, ROOT, file))
    const target = resolve(cwd, OUT, file)
    if (existsSync(target) && readFileSync(target).equals(css)) continue
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, css)
  }
}

function reloadConfig(cwd: string): void {
  const now = new Date()
  utimesSync(resolve(cwd, CONFIG), now, now)
}

function followSources(cwd: string, entries: readonly string[]): void {
  let settled: NodeJS.Timeout | undefined
  const stop: unknown = Reflect.get(globalThis, STOP)
  if (typeof stop === 'function') stop()
  const watcher = watchFolder(resolve(cwd, ROOT), { recursive: true }, () => {
    clearTimeout(settled)
    settled = setTimeout(() => {
      writeChangedStyles(cwd)
      if (sortedEntries(cwd).join() !== entries.join()) reloadConfig(cwd)
    }, WRITE_SETTLED)
  })
  Reflect.set(globalThis, STOP, () => watcher.close())
}

export default defineConfig(({ cwd = process.cwd(), watch }) => {
  const entry = sortedEntries(cwd)
  if (watch) followSources(cwd, entry)
  return {
    entry,
    clean: !watch,
    root: ROOT,
    outDir: OUT,
    platform: 'neutral',
    format: 'esm',
    unbundle: true,
    fixedExtension: false,
    dts: !watch,
    deps: { neverBundle: [/^node:/], onlyBundle: [] },
    checks: { moduleLevelDirective: false },
    hooks: { 'build:done': () => writeChangedStyles(cwd) },
    plugins: [babel({ plugins: [[reactCompiler, { target: '19', panicThreshold: watch ? 'none' : 'all_errors' }]] })],
  }
})

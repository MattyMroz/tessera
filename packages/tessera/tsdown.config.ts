import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import babel from '@rolldown/plugin-babel'
import reactCompiler from 'babel-plugin-react-compiler'
import { defineConfig } from 'tsdown'

const ROOT = 'src'
const OUT = 'dist'
const STYLE_FOLDERS = ['pillars', 'recipes', 'components', 'styles']
const SOURCE = /\.tsx?$/
const TEST = /\.test\.tsx?$/

function sortedEntries(cwd: string): string[] {
  return readdirSync(resolve(cwd, ROOT), { recursive: true, encoding: 'utf8' })
    .map((file) => `${ROOT}/${file.replaceAll('\\', '/')}`)
    .filter((file) => SOURCE.test(file) && !TEST.test(file))
    .toSorted()
}

function writeChangedStyles(cwd: string): void {
  for (const folder of STYLE_FOLDERS.filter((name) => existsSync(resolve(cwd, ROOT, name)))) {
    const source = resolve(cwd, ROOT, folder)
    for (const file of readdirSync(source, { recursive: true, encoding: 'utf8' }).filter((name) => name.endsWith('.css'))) {
      const css = readFileSync(resolve(source, file))
      const target = resolve(cwd, OUT, folder, file)
      if (existsSync(target) && readFileSync(target).equals(css)) continue
      mkdirSync(dirname(target), { recursive: true })
      writeFileSync(target, css)
    }
  }
}

export default defineConfig(({ cwd = process.cwd(), watch }) => ({
  entry: sortedEntries(cwd),
  clean: !watch,
  root: ROOT,
  outDir: OUT,
  platform: 'neutral',
  format: 'esm',
  unbundle: true,
  fixedExtension: false,
  dts: true,
  deps: { neverBundle: [/^node:/], onlyBundle: [] },
  checks: { moduleLevelDirective: false },
  hooks: { 'build:done': () => writeChangedStyles(cwd) },
  plugins: [babel({ plugins: [[reactCompiler, { target: '19', panicThreshold: 'all_errors' }]] })],
}))

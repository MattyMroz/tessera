import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import babel from '@rolldown/plugin-babel'
import reactCompiler from 'babel-plugin-react-compiler'
import type { Plugin } from 'rolldown'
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

function watchStyles(cwd: string): Plugin {
  return {
    name: 'tessera:watch-styles',
    buildStart() {
      for (const file of styleFiles(cwd)) this.addWatchFile(resolve(cwd, ROOT, file))
    },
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
  plugins: [watchStyles(cwd), babel({ plugins: [[reactCompiler, { target: '19', panicThreshold: 'all_errors' }]] })],
}))

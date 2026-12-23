import { cpSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import babel from '@rolldown/plugin-babel'
import reactCompiler from 'babel-plugin-react-compiler'
import { defineConfig } from 'tsdown'

const SOURCE = 'src'
const OUTPUT = 'dist'
const CODE = /\.tsx?$/
const BESIDE_CODE = /\.(?:test|spec|doc|demo)\.tsx?$|^doc\.ts$/

function listCode(): string[] {
  return readdirSync(join(import.meta.dirname, SOURCE), { recursive: true, encoding: 'utf8' })
    .map((file) => file.replaceAll('\\', '/'))
    .filter((file) => CODE.test(file) && !BESIDE_CODE.test(file))
    .map((file) => `${SOURCE}/${file}`)
    .toSorted()
}

function copyStyles(): void {
  cpSync(join(import.meta.dirname, SOURCE), join(import.meta.dirname, OUTPUT), {
    recursive: true,
    filter: (file) => file.endsWith('.css') || statSync(file).isDirectory(),
  })
}

export default defineConfig({
  entry: listCode(),
  root: SOURCE,
  outDir: OUTPUT,
  clean: true,
  platform: 'neutral',
  format: 'esm',
  unbundle: true,
  fixedExtension: false,
  dts: true,
  deps: { neverBundle: [/^node:/], onlyBundle: [] },
  checks: { moduleLevelDirective: false },
  hooks: { 'build:done': copyStyles },
  plugins: [babel({ plugins: [[reactCompiler, { target: '19', panicThreshold: 'all_errors' }]] })],
})

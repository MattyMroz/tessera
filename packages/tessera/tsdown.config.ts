import { cpSync, readdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import babel from '@rolldown/plugin-babel'
import reactCompiler from 'babel-plugin-react-compiler'
import { defineConfig } from 'tsdown'
import { writeDocs } from './docs/write-docs.ts'

const SOURCE = 'src'
const OUTPUT = 'dist'
const CODE = /\.tsx?$/
const BESIDE_CODE = /\.(?:test|spec|doc|demo)\.tsx?$|^doc\.ts$/

function listCode(folder: string): string[] {
  return readdirSync(resolve(folder, SOURCE), { recursive: true, encoding: 'utf8' })
    .map((file) => file.replaceAll('\\', '/'))
    .filter((file) => CODE.test(file) && !BESIDE_CODE.test(file))
    .map((file) => `${SOURCE}/${file}`)
    .toSorted()
}

function copyStyles(folder: string): void {
  cpSync(join(folder, SOURCE), join(folder, OUTPUT), {
    recursive: true,
    filter: (file) => file.endsWith('.css') || statSync(file).isDirectory(),
  })
}

export default defineConfig(({ cwd = process.cwd() }) => ({
  entry: listCode(cwd),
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
  hooks: {
    'build:done': async () => {
      copyStyles(cwd)
      await writeDocs(cwd, OUTPUT)
    },
  },
  plugins: [babel({ plugins: [[reactCompiler, { target: '19', panicThreshold: 'all_errors' }]] })],
}))

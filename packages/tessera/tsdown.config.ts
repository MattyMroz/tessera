import { cpSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import babel from '@rolldown/plugin-babel'
import reactCompiler from 'babel-plugin-react-compiler'
import type { Plugin } from 'rolldown'
import { defineConfig } from 'tsdown'
import { writeDocs } from './docs/write-docs.ts'
import { readElements } from './src/eslint/read-elements.ts'

const SOURCE = 'src'
const OUTPUT = 'dist'
const CODE = /\.tsx?$/
const BESIDE_CODE = /\.(?:test|spec|doc|demo)\.tsx?$|^doc\.ts$|^eslint\/read-elements\.ts$/
const LIST_OF_ELEMENTS = /[\\/]eslint[\\/]elements\.ts$/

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

const writeElements: Plugin = {
  name: 'tessera:elements',
  load: {
    filter: { id: LIST_OF_ELEMENTS },
    handler: () => {
      const elements = readElements(join(import.meta.dirname, SOURCE, 'components'))
      return { code: `export const ELEMENTS = ${JSON.stringify(elements)}`, moduleType: 'js' }
    },
  },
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
  hooks: {
    'build:done': async () => {
      copyStyles()
      await writeDocs(import.meta.dirname, OUTPUT)
    },
  },
  plugins: [writeElements, babel({ plugins: [[reactCompiler, { target: '19', panicThreshold: 'all_errors' }]] })],
})

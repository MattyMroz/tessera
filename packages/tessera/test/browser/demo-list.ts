import { resolve } from 'node:path'
import type { BunPlugin } from 'bun'
import { ELEMENT_NAMES, nameOfDemo } from './demo-names'
import type { Demos } from './stage'

const SOURCE = resolve(import.meta.dirname, '../../src')
const SCENE_FILES = ['fields', 'forms', 'load', 'places', 'popups', 'sliders', 'swaps', 'bench/bench']
const SCENES = SCENE_FILES.map((name) => [name.replace(/.*\//, ''), resolve(import.meta.dirname, `${name}.tsx`)] as const)
const DEMO_FILES = new Bun.Glob('{pillars,blocks,components}/*/*.demo.tsx')

type DemoFiles = ReadonlyMap<string, string>

export function findDemos(): DemoFiles {
  const files = [...DEMO_FILES.scanSync(SOURCE)].toSorted()
  return new Map(files.map((file) => [nameOfDemo(file), resolve(SOURCE, file)]))
}

export function demosOnServer(files: DemoFiles): Demos {
  return Object.fromEntries([...files].map(([name, file]) => [name, () => import(file)]))
}

function writeModule(files: DemoFiles): string {
  const lines = [...files, ...SCENES].map(([name, file]) => `  ${JSON.stringify(name)}: () => import(${JSON.stringify(file)}),`)
  return `export const DEMOS = {\n${lines.join('\n')}\n}`
}

function writeElements(): string {
  const lines = ELEMENT_NAMES.map((name) => {
    const doc = resolve(SOURCE, 'components', name, `${name}.doc.ts`)
    return `  ${JSON.stringify(name)}: { parts: () => import('@mattymroz/tessera/${name}'), doc: () => import(${JSON.stringify(doc)}) },`
  })
  return `export const ELEMENTS = {\n${lines.join('\n')}\n}`
}

export function demoList(files: DemoFiles): BunPlugin {
  return {
    name: 'demo-list',
    setup(build) {
      const modules = new Map([['tessera:demos', writeModule(files)], ['tessera:elements', writeElements()]])
      build.onResolve({ filter: /^tessera:/ }, ({ path }) => ({ path, namespace: 'demos' }))
      build.onLoad({ filter: /.*/, namespace: 'demos' }, ({ path }) => ({ loader: 'ts', resolveDir: SOURCE, contents: modules.get(path) ?? '' }))
    },
  }
}

import { resolve } from 'node:path'
import type { BunPlugin } from 'bun'
import { nameOfDemo } from './demo-names'
import type { Demos } from './stage'

const SOURCE = resolve(import.meta.dirname, '../../src')
const SCENES = ['load', 'places', 'roots', 'themes', 'directions', 'given'].map((name) => [name, resolve(import.meta.dirname, `${name}.tsx`)] as const)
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

export function demoList(files: DemoFiles): BunPlugin {
  return {
    name: 'demo-list',
    setup(build) {
      build.onResolve({ filter: /^tessera:demos$/ }, ({ path }) => ({ path, namespace: 'demos' }))
      build.onLoad({ filter: /.*/, namespace: 'demos' }, () => ({ loader: 'ts', resolveDir: SOURCE, contents: writeModule(files) }))
    },
  }
}

import { existsSync } from 'node:fs'
import { basename, resolve } from 'node:path'
import { CHOICES } from '@mattymroz/tessera/theme/choices'
import { ThemeScript } from '@mattymroz/tessera/theme/theme-script'
import { createElement } from 'react'
import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import { demoList, demosOnServer, findDemos } from './demo-list'
import { stageOf, type Demos } from './stage'
import { ASSET_ROUTE, readStyles } from './styles'

const PACKAGE = resolve(import.meta.dirname, '../..')
const ENTRY = resolve(import.meta.dirname, 'main.tsx')
const PAGE_STYLE = 'body{margin:0;background:var(--ts-depth-page)}main{display:grid;justify-items:start;gap:24px;padding:24px}main>[data-block=field]{justify-self:stretch}main[data-in]{grid-template-columns:minmax(0,1fr);justify-items:stretch}'

type HarnessOptions = { readonly port: number; readonly from: 'src' | 'dist'; readonly style?: string | undefined }

function writeTheme(search: URLSearchParams): string {
  const app: object = Object.fromEntries([['mode', 'light'] as const, ...search].filter(([name]) => name in CHOICES))
  return renderToStaticMarkup(createElement(ThemeScript, app))
}

async function writePage(search: URLSearchParams, demos: Demos): Promise<string> {
  const html = search.has('server') ? renderToString(await stageOf(demos, search)) : ''
  const direction = search.get('dir') === 'rtl' ? 'rtl' : 'ltr'
  return `<!doctype html><html lang="en" dir="${direction}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">${writeTheme(search)}<title>Tessera</title><link rel="icon" href="data:,"><link rel="stylesheet" href="/tessera.css"><style>${PAGE_STYLE}</style></head><body><div id="root">${html}</div><script type="module" src="/main.js"></script></body></html>`
}

async function buildScripts(files: ReadonlyMap<string, string>, from: HarnessOptions['from']): Promise<ReadonlyMap<string, Blob>> {
  const react = process.env.NODE_ENV === 'production' ? 'production' : 'development'
  const { outputs } = await Bun.build({
    entrypoints: [ENTRY],
    target: 'browser',
    splitting: true,
    conditions: from === 'src' ? ['source'] : [],
    define: { 'process.env.NODE_ENV': JSON.stringify(react) },
    minify: react === 'production',
    naming: { entry: '[name].[ext]', chunk: '[name]-[hash].[ext]' },
    plugins: [demoList(files)],
  })
  return new Map(outputs.map((output) => [`/${basename(output.path)}`, output]))
}

function answerAsset(pathname: string): Response {
  const file = decodeURIComponent(pathname.slice(ASSET_ROUTE.length))
  return pathname.startsWith(ASSET_ROUTE) && existsSync(file) ? new Response(Bun.file(file)) : new Response('', { status: 404 })
}

export async function startHarness({ port, from, style }: HarnessOptions): Promise<Bun.Server<undefined>> {
  const files = findDemos()
  const demos = demosOnServer(files)
  const scripts = await buildScripts(files, from)
  const sheet = style ?? resolve(PACKAGE, from, 'tessera.css')
  return Bun.serve({
    port,
    async fetch(request) {
      const { pathname, searchParams } = new URL(request.url)
      if (pathname === '/') return new Response(await writePage(searchParams, demos), { headers: { 'content-type': 'text/html' } })
      if (pathname === '/tessera.css') return new Response(readStyles(sheet), { headers: { 'content-type': 'text/css' } })
      const script = scripts.get(pathname)
      return script ? new Response(script, { headers: { 'content-type': 'text/javascript' } }) : answerAsset(pathname)
    },
  })
}

if (import.meta.main) {
  const from = process.env.HARNESS_FROM === 'dist' ? 'dist' : 'src'
  const server = await startHarness({ port: Number(process.env.HARNESS_PORT ?? 4320), from, style: process.env.HARNESS_STYLE })
  process.stdout.write(`${findDemos().size} demo files from ${from} at ${server.url}\n`)
}

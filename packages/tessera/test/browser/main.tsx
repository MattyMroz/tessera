import { createRoot, hydrateRoot } from 'react-dom/client'
import { DEMOS } from 'tessera:demos'
import { stageOf } from './stage'

async function announce(root: HTMLElement): Promise<void> {
  await document.fonts.ready
  requestAnimationFrame(() => root.setAttribute('data-ready', ''))
}

async function start(): Promise<void> {
  const search = new URLSearchParams(location.search)
  const root = document.getElementById('root')
  if (!root) throw new Error('The page has no #root')
  const stage = await stageOf(DEMOS, search.get('demo') ?? '', () => void announce(root))
  if (search.has('server')) hydrateRoot(root, stage, { onRecoverableError: reportError })
  else createRoot(root).render(stage)
}

await start()

import type { CDPSession } from '@playwright/test'
import { settle, type Lab } from './lab'

export type OwnLayer = { readonly piece: string; readonly node: string; readonly reasons: readonly string[] }

type Owner = Omit<OwnLayer, 'reasons'> | null

type RawLayer = { readonly layerId: string; readonly backendNodeId?: number; readonly drawsContent: boolean; readonly width: number; readonly height: number }

const LONGEST_WAIT = 5000
const COMES_FROM_ANOTHER = /Overlap$/

export async function listLayers({ page, cdp }: Lab): Promise<readonly OwnLayer[]> {
  await settle(page)
  const reported = new Promise<readonly RawLayer[]>((done) => cdp.once('LayerTree.layerTreeDidChange', ({ layers }) => done(layers ?? [])))
  await cdp.send('DOM.getDocument', { depth: 0 })
  await cdp.send('LayerTree.enable')
  await settle(page)
  const layers = await Promise.race([reported, page.waitForTimeout(LONGEST_WAIT).then(() => undefined)])
  if (!layers) throw new Error('Chromium reported no layer tree')
  const drawn = layers.filter(({ drawsContent, width, height }) => drawsContent && width * height > 0)
  const owned = await Promise.all(drawn.map((layer) => describeLayer(cdp, layer)))
  await cdp.send('LayerTree.disable')
  return owned.flatMap((layer) => layer ?? [])
}

async function describeLayer(cdp: CDPSession, { layerId, backendNodeId }: RawLayer): Promise<OwnLayer | undefined> {
  if (backendNodeId === undefined) return undefined
  const { object } = await cdp.send('DOM.resolveNode', { backendNodeId })
  if (object.objectId === undefined) return undefined
  const { result } = await cdp.send('Runtime.callFunctionOn', { objectId: object.objectId, functionDeclaration: String(describeOwner), returnByValue: true })
  const owner = readOwner(result.value)
  if (!owner) return undefined
  const { compositingReasonIds } = await cdp.send('LayerTree.compositingReasons', { layerId })
  const reasons = (compositingReasonIds ?? []).filter((reason) => !COMES_FROM_ANOTHER.test(reason))
  return reasons.length > 0 ? { ...owner, reasons } : undefined
}

function readOwner(value: unknown): Owner {
  if (typeof value !== 'object' || value === null || !('piece' in value) || !('node' in value)) return null
  return { piece: String(value.piece), node: String(value.node) }
}

function describeOwner(this: Node): Owner {
  const element = this instanceof Element ? this : this.parentElement
  const piece = element?.closest('[data-piece]')?.getAttribute('data-piece')
  if (!element || !piece || element.getAnimations().some(({ playState, timeline }) => playState === 'running' && timeline === document.timeline)) return null
  const marks = ['data-block', 'data-slot', 'role'].flatMap((name) => (element.hasAttribute(name) ? [`${name}=${element.getAttribute(name) ?? ''}`] : []))
  return { piece, node: [element.localName, ...marks].join(' ') }
}

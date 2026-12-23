import type { Numbers } from './budgets'
import { withLab, type Bench, type Scene } from './lab'
import { listLayers, type OwnLayer } from './layers'
import { findNew, listSharedListeners } from './listeners'
import { measureOwnCode } from './sizes'
import { measureTimings, readKinds } from './timings'
import { countThemeCommits, measureHand, touchPiece } from './visit'

export type Measured = { readonly numbers: Numbers; readonly motions?: number; readonly openingCommits?: number; readonly notes: readonly string[] }

export type MeasuredScene = Measured & { readonly kinds: readonly string[] }

const FULL_SCENE = 500

export async function measureScene(bench: Bench, only?: readonly string[]): Promise<MeasuredScene> {
  const chosen = only ? { only } : {}
  const scene: Scene = { ...chosen, pieces: FULL_SCENE }
  const few = await withLab(bench, { ...chosen, pieces: 'each' }, listSharedListeners)
  const { added, layers, kinds } = await withLab(bench, scene, async (lab) => ({
    added: findNew(few, await listSharedListeners(lab)),
    layers: await listLayers(lab),
    kinds: await readKinds(lab),
  }))
  const numbers: Numbers = { sharedListeners: added.length, layers: layers.length, ...(await measureTimings(bench, scene)) }
  return { kinds, numbers, notes: [...added, ...layers.map(describeLayer)] }
}

export async function measureElement(bench: Bench, name: string): Promise<Measured> {
  return withLab(bench, { only: [name], pieces: 'each' }, async (lab) => {
    const layers = await listLayers(lab)
    const themeCommits = await countThemeCommits(lab)
    const { hover, press, choice, opening, motion } = await touchPiece(lab, name)
    const hand = await measureHand(lab, name)
    const numbers: Numbers = {
      ownCode: measureOwnCode(name),
      hoverCommits: hover,
      pressCommits: press,
      choiceCommits: choice,
      themeCommits,
      layers: layers.length,
      motionCauses: motion.causes.length,
      motionFrame: motion.worst,
      ...(hand === undefined ? {} : { handFrameSlow: hand }),
    }
    return { numbers, motions: motion.motions, openingCommits: opening, notes: [...motion.causes, ...layers.map(describeLayer)] }
  })
}

function describeLayer({ piece, node, reasons }: OwnLayer): string {
  return `${piece}: ${node} is a layer (${reasons.join(', ')})`
}

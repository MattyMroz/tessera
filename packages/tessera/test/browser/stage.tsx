import { Tessera } from '@mattymroz/tessera/tessera'
import { StrictMode, useEffect, type ComponentType, type ReactNode } from 'react'

type DemoFile = Readonly<Record<string, ComponentType>>

export type Demos = Readonly<Record<string, () => Promise<DemoFile>>>

type Shown = { readonly key: string; readonly Demo: ComponentType }

type StageProps = { readonly shown: readonly Shown[]; readonly onMount: () => void }

export function nameOfDemo(file: string): string {
  return file
    .replaceAll('\\', '/')
    .replace(/^components\//, '')
    .replace(/\/[^/]+$/, '')
}

async function readShown(demos: Demos, wanted: string): Promise<Shown[]> {
  const [, folder, only] = /^(.+)\/([A-Z]\w*|\*)$/.exec(wanted) ?? []
  const name = folder ?? wanted
  if (name === '*') return (await Promise.all(Object.keys(demos).map((every) => readShown(demos, `${every}/${only}`)))).flat()
  const load = demos[name]
  if (!load) throw new Error(`No demo file for ${name}; known: ${Object.keys(demos).join(', ')}`)
  return Object.entries(await load())
    .filter(([key]) => only === undefined || key === only)
    .map(([key, Demo]) => ({ key: `${name}/${key}`, Demo }))
}

function Stage({ shown, onMount }: StageProps) {
  useEffect(onMount, [onMount])
  return shown.map(({ key, Demo }) => (
    <main key={key} data-demo={key}>
      <Demo />
    </main>
  ))
}

export async function stageOf(demos: Demos, wanted: string, onMount: () => void = () => undefined): Promise<ReactNode> {
  const shown = (await Promise.all(wanted.split(',').filter(Boolean).map((one) => readShown(demos, one)))).flat()
  if (shown.length === 0) throw new Error(`Nothing to show for ${wanted}`)
  return (
    <StrictMode>
      <Tessera>
        <Stage shown={shown} onMount={onMount} />
      </Tessera>
    </StrictMode>
  )
}

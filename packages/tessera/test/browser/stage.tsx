import { Group } from '@mattymroz/tessera/group'
import { Tessera } from '@mattymroz/tessera/tessera'
import { StrictMode, useEffect, type ComponentType, type ReactNode } from 'react'

type DemoFile = Readonly<Record<string, ComponentType>>

export type Demos = Readonly<Record<string, () => Promise<DemoFile>>>

type Shown = { readonly key: string; readonly Demo: ComponentType }

type Axis = 'row' | 'column' | undefined

type StageProps = { readonly shown: readonly Shown[]; readonly axis: Axis; readonly onMount: () => void }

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

function Stage({ shown, axis, onMount }: StageProps) {
  useEffect(onMount, [onMount])
  if (axis) {
    return (
      <main data-demo={shown.map(({ key }) => key).join(' ')} data-in={axis}>
        <Group axis={axis}>
          {shown.map(({ key, Demo }) => (
            <Demo key={key} />
          ))}
        </Group>
      </main>
    )
  }
  return shown.map(({ key, Demo }) => (
    <main key={key} data-demo={key}>
      <Demo />
    </main>
  ))
}

function readAxis(axis: string | null): Axis {
  if (axis === null || axis === 'row' || axis === 'column') return axis ?? undefined
  throw new Error(`Nothing can stand in a ${axis}; known: row, column`)
}

export async function stageOf(demos: Demos, search: URLSearchParams, onMount: () => void = () => undefined): Promise<ReactNode> {
  const wanted = search.get('demo') ?? ''
  const shown = (await Promise.all(wanted.split(',').filter(Boolean).map((one) => readShown(demos, one)))).flat()
  if (shown.length === 0) throw new Error(`Nothing to show for ${wanted}`)
  return (
    <StrictMode>
      <Tessera>
        <Stage shown={shown} axis={readAxis(search.get('in'))} onMount={onMount} />
      </Tessera>
    </StrictMode>
  )
}

import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Tessera } from '@mattymroz/tessera/tessera'
import { StrictMode, useEffect, type ComponentType, type ReactNode } from 'react'

type DemoFile = Readonly<Record<string, ComponentType>>

export type Demos = Readonly<Record<string, () => Promise<DemoFile>>>

type Shown = { readonly key: string; readonly Demo: ComponentType }

type Host = 'row' | 'column' | 'card' | undefined

type StageProps = { readonly shown: readonly Shown[]; readonly host: Host; readonly onMount: () => void }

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

function Stage({ shown, host, onMount }: StageProps) {
  useEffect(onMount, [onMount])
  if (host) {
    const names = shown.map(({ key }) => key).join(' ')
    const things = (
      <Group axis={host === 'row' ? 'row' : 'column'} data-shown={names}>
        {shown.map(({ key, Demo }) => (
          <Demo key={key} />
        ))}
      </Group>
    )
    return (
      <main data-demo={names} data-in={host}>
        {host === 'card' ? <Card title="Everything in one card">{things}</Card> : things}
      </main>
    )
  }
  return shown.map(({ key, Demo }) => (
    <main key={key} data-demo={key}>
      <Demo />
    </main>
  ))
}

function readHost(host: string | null): Host {
  if (host === null || host === 'row' || host === 'column' || host === 'card') return host ?? undefined
  throw new Error(`Nothing can stand in a ${host}; known: row, column, card`)
}

export async function stageOf(demos: Demos, search: URLSearchParams, onMount: () => void = () => undefined): Promise<ReactNode> {
  const wanted = search.get('demo') ?? ''
  const shown = (await Promise.all(wanted.split(',').filter(Boolean).map((one) => readShown(demos, one)))).flat()
  if (shown.length === 0) throw new Error(`Nothing to show for ${wanted}`)
  return (
    <StrictMode>
      <Tessera>
        <Stage shown={shown} host={readHost(search.get('in'))} onMount={onMount} />
      </Tessera>
    </StrictMode>
  )
}

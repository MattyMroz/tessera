import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Tessera } from '@mattymroz/tessera/tessera'
import { StrictMode, useEffect, type ComponentType, type ReactNode } from 'react'
import { SLOT_NAMES, type SlotName } from './slot-names'
import { SLOTS } from './slots'

type DemoFile = Readonly<Record<string, ComponentType>>

export type Demos = Readonly<Record<string, () => Promise<DemoFile>>>

type Shown = { readonly key: string; readonly Demo: ComponentType }

type Host = (typeof HOSTS)[number] | undefined

type StageProps = { readonly shown: readonly Shown[]; readonly host: Host; readonly onMount: () => void }

const HOSTS = ['row', 'column', 'card', ...SLOT_NAMES] as const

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
  if (isSlot(host)) {
    const Slot = SLOTS[host]
    return shown.map(({ key, Demo }) => (
      <main key={key} data-demo={key} data-in={host}>
        <Slot>
          <Demo />
        </Slot>
      </main>
    ))
  }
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

function readHost(name: string | null): Host {
  const host = HOSTS.find((one) => one === name)
  if (name !== null && host === undefined) throw new Error(`Nothing can stand in a ${name}; known: ${HOSTS.join(', ')}`)
  return host
}

function isSlot(host: Host): host is SlotName {
  return SLOT_NAMES.some((name) => name === host)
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

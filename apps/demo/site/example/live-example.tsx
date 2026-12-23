'use client'

import { Suspense, use, type ComponentType } from 'react'

export type Floor = 'components' | 'blocks' | 'pillars'

export type LiveExampleProps = { readonly floor: Floor; readonly name: string; readonly example: string }

type Demo = Readonly<Record<string, ComponentType>>

const LOADERS: Readonly<Record<Floor, (name: string) => Promise<Demo>>> = {
  components: (name) => import(`../../../../packages/tessera/src/components/${name}/${name}.demo.tsx`),
  blocks: (name) => import(`../../../../packages/tessera/src/blocks/${name}/${name}.demo.tsx`),
  pillars: (name) => import(`../../../../packages/tessera/src/pillars/${name}/${name}.demo.tsx`),
}

const demos = new Map<string, Promise<Demo>>()

export function LiveExample(props: LiveExampleProps) {
  return (
    <Suspense>
      <Loaded {...props} />
    </Suspense>
  )
}

function Loaded({ floor, name, example }: LiveExampleProps) {
  const Example = use(loadDemo(floor, name))[example]
  if (!Example) throw new Error(`There is no example ${floor}/${name}/${example}`)
  return <Example />
}

function loadDemo(floor: Floor, name: string): Promise<Demo> {
  const address = `${floor}/${name}`
  const demo = demos.get(address) ?? LOADERS[floor](name)
  demos.set(address, demo)
  return demo
}

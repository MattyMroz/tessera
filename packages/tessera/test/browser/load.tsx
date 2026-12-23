import type { ComponentType, CSSProperties } from 'react'
import { DEMOS } from 'tessera:demos'

type Piece = { readonly name: string; readonly Demo: ComponentType }

const FULL_SCENE = 500
const EACH_ONCE = 'each'
const OWN_NAME = 'load'
const ROWS: CSSProperties = { display: 'flex', flexWrap: 'wrap', alignItems: 'start', gap: 8 }

const search = new URLSearchParams(location.search)
const pieces = await collectPieces(search.get('only')?.split(',') ?? [])
const kinds = [...new Set(pieces.map(({ name }) => name))]
const count = search.get('pieces') === EACH_ONCE ? pieces.length : Number(search.get('pieces') ?? FULL_SCENE)

export function Load() {
  return (
    <>
      <output>{`${count} pieces of ${kinds.length}: ${kinds.join(', ')}`}</output>
      <div style={ROWS} data-kinds={kinds.join(' ')}>
        {Array.from({ length: count }, (_, index) => {
          const piece = pieces[index % pieces.length]
          return piece && <LoadPiece key={index} {...piece} />
        })}
      </div>
    </>
  )
}

function LoadPiece({ name, Demo }: Piece) {
  return (
    <div data-piece={name}>
      <Demo />
    </div>
  )
}

async function collectPieces(only: readonly string[]): Promise<readonly Piece[]> {
  const names = Object.keys(DEMOS).filter((name) => (only.length > 0 ? only.includes(name) : name !== OWN_NAME))
  const files = await Promise.all(names.map(async (name) => ({ name, demos: (await DEMOS[name]?.()) ?? {} })))
  const controls = files.flatMap(({ name, demos }) => (demos.InRow ? [{ name, Demo: demos.InRow }] : []))
  if (controls.length > 0 && only.length === 0) return controls
  return files.flatMap(({ name, demos }) => {
    const chosen = demos.InRow ?? demos.Preview
    return (chosen ? [chosen] : Object.values(demos)).map((Demo) => ({ name, Demo }))
  })
}

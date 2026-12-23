'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Drawing } from './drawing'
import { findPopups } from './find-popups'
import { followChanges } from './follow-changes'
import { layOut, type Picture } from './lay-out'
import { measure } from './measure'
import { listObstacles } from './measure-heights'
import { readScene } from './read-scene'
import { createSizeReader } from './read-sizes'

export type MeasuresProps = {
  readonly shown: boolean
  readonly children: ReactNode
}

type Measured = {
  readonly picture: Picture
  readonly popups: readonly Element[]
}

type CanvasProps = {
  readonly example: Element
  readonly place: CSSProperties
}

const NOTHING: Measured = { picture: { bands: [], strokes: [], circles: [], labels: [] }, popups: [] }

const OVER_EXAMPLE: CSSProperties = { position: 'absolute', inset: 0, inlineSize: '100%', blockSize: '100%', overflow: 'visible', pointerEvents: 'none' }

const OVER_PAGE: CSSProperties = { ...OVER_EXAMPLE, inset: '0 auto auto 0', inlineSize: 1, blockSize: 1, zIndex: 2147483647 }

export function Measures({ shown, children }: MeasuresProps) {
  const [example, setExample] = useState<Element | null>(null)
  return (
    <div style={{ position: 'relative' }}>
      <div ref={setExample}>{children}</div>
      {shown && example && <Canvas example={example} place={OVER_EXAMPLE} />}
    </div>
  )
}

function Canvas({ example, place }: CanvasProps) {
  const canvas = useRef<SVGSVGElement>(null)
  const [{ picture, popups }, setMeasured] = useState(NOTHING)
  useEffect(() => {
    const svg = canvas.current
    if (!svg) return undefined
    const readSizes = createSizeReader(svg)
    return followChanges(example, () => {
      const scene = readScene(example, svg, readSizes)
      setMeasured({ picture: layOut(measure(scene), listObstacles(scene)), popups: findPopups(example) })
    })
  }, [example])
  return (
    <>
      <svg ref={canvas} aria-hidden="true" data-measures="" style={place}>
        <Drawing {...picture} />
      </svg>
      {popups.map((popup, index) => createPortal(<Canvas example={popup} place={OVER_PAGE} />, document.body, String(index)))}
    </>
  )
}

'use client'

import { Button } from '@mattymroz/tessera/button'
import { useRef, type CSSProperties } from 'react'

export type OwnColorProps = { readonly color: string; readonly chosen: boolean; readonly onChoose: (color: string) => void }

export function ColorDot({ color }: { readonly color: string }) {
  return <span data-recipe="swatch" style={{ '--ts-i-color': color } as CSSProperties} />
}

export function OwnColor({ color, chosen, onChoose }: OwnColorProps) {
  const picker = useRef<HTMLInputElement>(null)
  const choose = () => {
    onChoose(color)
    picker.current?.click()
  }
  return (
    <div className="relative grid">
      <Button variant="soft" icon={<ColorDot color={color} />} aria-pressed={chosen} onClick={choose}>
        {'Your own color '}
        <span data-recipe="text" data-variant="kbd">
          {color.toUpperCase()}
        </span>
      </Button>
      <input ref={picker} type="color" tabIndex={-1} aria-hidden="true" value={color} onChange={(event) => onChoose(event.currentTarget.value)} className="sr-only bottom-0 left-0" />
    </div>
  )
}

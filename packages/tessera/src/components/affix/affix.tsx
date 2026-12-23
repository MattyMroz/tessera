'use client'

import ArrowUp from 'lucide-react/icons/arrow-up'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { watchScroll, type ScrollWatch } from '../../behavior/scroll-away'
import { BARE, flag, type NativeProps } from '../../blocks/cell/native'
import { Layer, LAYER_CONTENT, type LayerProps } from '../../blocks/layer/layer'
import { Button } from '../button/button'

type AffixPlace = {
  readonly side?: Extract<LayerProps['side'], 'top' | 'bottom'> | undefined
  readonly align?: LayerProps['align']
}

type AffixOwn = AffixPlace & {
  readonly open?: boolean | undefined
  readonly children: ReactNode
}

export type AffixProps = NativeProps<'div', AffixOwn>

export type BackToTopProps = AffixPlace & { readonly label: string }

export function Affix({ side, align, open, children, ...rest }: AffixProps) {
  const isAway = open === false
  return (
    <Layer place="corner" side={side ?? 'bottom'} align={align ?? 'end'}>
      <div {...rest} {...BARE} {...LAYER_CONTENT} inert={isAway} data-ending-style={flag(isAway)}>
        {children}
      </div>
    </Layer>
  )
}

export function BackToTop({ label, ...place }: BackToTopProps) {
  const button = useRef<HTMLButtonElement>(null)
  const watch = useRef<ScrollWatch>(undefined)
  const [isAway, setAway] = useState(false)
  useEffect(() => {
    if (!button.current) return undefined
    watch.current = watchScroll(button.current, setAway)
    return watch.current.stop
  }, [])
  return (
    <Affix {...place} open={isAway}>
      <Button ref={button} variant="raised" icon={<ArrowUp />} label={label} onClick={() => watch.current?.toStart()} />
    </Affix>
  )
}

'use client'

import { Toggle, TOGGLE_VARIANTS } from '@mattymroz/tessera/toggle'
import Star from 'lucide-react/icons/star'
import { Edge, LONG } from '../edge'

export function ToggleEdge() {
  return (
    <Edge data-edge-component="toggle" title="Toggle">
      {TOGGLE_VARIANTS.map((variant) => (
        <Toggle key={variant} variant={variant} size="xs" aria-label={`Star, ${variant}`} icon={<Star />} defaultPressed />
      ))}
      {TOGGLE_VARIANTS.map((variant) => (
        <Toggle key={variant} variant={variant} size="xl">
          A
        </Toggle>
      ))}
      {TOGGLE_VARIANTS.map((variant) => (
        <Toggle key={variant} variant={variant} icon={<Star />} disabled defaultPressed>
          Disabled
        </Toggle>
      ))}
      {TOGGLE_VARIANTS.map((variant) => (
        <Toggle key={variant} variant={variant} icon={<Star />} defaultPressed>
          {LONG}
        </Toggle>
      ))}
    </Edge>
  )
}

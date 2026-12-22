'use client'

import * as demos from '../../../../content/item/demos'
import { Edge } from '../edge'

export function ItemEdge() {
  return (
    <Edge data-edge-component="item" title="Item">
      {Object.entries(demos).map(([name, Demo]) => (
        <div key={name} data-demo={name} className="w-full">
          <Demo />
        </div>
      ))}
    </Edge>
  )
}

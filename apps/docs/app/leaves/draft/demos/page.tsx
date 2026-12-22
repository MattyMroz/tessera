import type { ReactNode } from 'react'
import { App, Drawers, Islands, Joined, Kept, Layouts, Panels, Preview } from '../../../../content/leaves/demos'

function Stage({ children }: { readonly children: ReactNode }) {
  return (
    <div data-recipe="surface" data-level="sunken" data-variant="stage">
      <div className="flex w-full max-w-160 flex-wrap items-center justify-center gap-card">{children}</div>
    </div>
  )
}

export default function Page() {
  return (
    <div className="mx-auto flex w-212 max-w-full flex-col gap-8 p-card">
      <Stage>
        <Preview />
      </Stage>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Stage>
          <Islands />
        </Stage>
        <Stage>
          <Joined />
        </Stage>
        <Stage>
          <Drawers />
        </Stage>
      </div>
      <Stage>
        <App />
      </Stage>
      <Stage>
        <Layouts />
      </Stage>
      <Stage>
        <Panels />
      </Stage>
      <Stage>
        <Kept />
      </Stage>
    </div>
  )
}

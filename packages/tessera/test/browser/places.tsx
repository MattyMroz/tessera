import { Text } from '@mattymroz/tessera/blocks/text'
import type { CSSProperties, ReactNode } from 'react'

type InsideProps = { readonly children: ReactNode }
type ThingProps = InsideProps & { readonly paint?: CSSProperties }
type NestProps = InsideProps & { readonly depth: number }
type SurfaceProps = InsideProps & {
  readonly level: keyof typeof SURFACES
  readonly mode?: 'light' | 'dark'
  readonly size?: 'lg'
  readonly corners?: 'md'
}

const DEPTHS = [0, 1, 2, 3] as const
const MODES = ['light', 'dark'] as const

const SURFACES = {
  canvas: { background: 'var(--ts-depth-canvas)' },
  card: { background: 'var(--ts-depth-card)', boxShadow: 'var(--ts-depth-card-shadow)' },
  tile: { background: 'var(--ts-depth-tile)', boxShadow: 'var(--ts-depth-tile-shadow)' },
  popup: { background: 'var(--ts-depth-popup)', boxShadow: 'var(--ts-depth-popup-shadow)' },
  window: { background: 'var(--ts-depth-window)', boxShadow: 'var(--ts-depth-window-shadow)' },
} as const satisfies Record<string, CSSProperties>

const CELL: CSSProperties = {
  display: 'grid',
  alignContent: 'center',
  boxSizing: 'border-box',
  inlineSize: 'fit-content',
  blockSize: 'var(--ts-own-size)',
  borderRadius: 'var(--ts-own-corner)',
  background: 'var(--ts-state-1)',
}

const CORNER = { borderRadius: 'calc(var(--ts-own-corner) * var(--ts-shape-curve))', cornerShape: 'var(--ts-shape-form)' }

const TILE: CSSProperties = { ...CELL, ...CORNER, inlineSize: 'calc(var(--ts-own-size) * 4)', background: 'var(--ts-color-on-ink)' }

const STACK: CSSProperties = { display: 'grid', justifyItems: 'start', gap: 'var(--ts-fit-near)', padding: 'var(--ts-fit-pad)' }

export function Levels() {
  return DEPTHS.map((depth) => (
    <Nest key={depth} depth={depth}>
      Every text starts on one line
    </Nest>
  ))
}

export function Containers() {
  return (
    <>
      <Fill place="in">
        <Surface level="card">
          <Levels />
        </Surface>
        <Surface level="popup" corners="md">
          <Levels />
        </Surface>
      </Fill>
      {MODES.map((mode) => (
        <Fill key={mode} place="in">
          <Surface level="window" mode={mode} size="lg">
            <Levels />
          </Surface>
        </Fill>
      ))}
    </>
  )
}

export function Corners() {
  return (
    <>
      <div data-block="" style={{ ...CELL, ...CORNER, background: 'var(--ts-color-ink)' }}>
        <div data-place="in" style={{ padding: 'var(--ts-fit-inset)' }}>
          <div data-block="" style={TILE} />
        </div>
      </div>
      <div data-block="" style={{ ...CORNER, borderRadius: 'calc(var(--ts-shape-surface) * var(--ts-shape-curve))', background: 'var(--ts-color-ink)' }}>
        <div data-place="free" style={{ display: 'grid', gap: 'var(--ts-fit-seam)', padding: 'var(--ts-fit-inset)' }}>
          <div data-block="" style={TILE} />
          <div data-block="" style={TILE} />
        </div>
      </div>
    </>
  )
}

export function Grounds() {
  return MODES.map((mode) => (
    <Surface key={mode} level="card" mode={mode}>
      <Fills depth={3}>
        <Surface level="canvas">
          <Text>Canvas</Text>
        </Surface>
        <Surface level="tile">
          <Text>Tile</Text>
        </Surface>
        <Surface level="popup">
          <Fills depth={1}>
            <Text>A popup starts again</Text>
          </Fills>
        </Surface>
        <Surface level="window">
          <Text>Window</Text>
        </Surface>
      </Fills>
    </Surface>
  ))
}

function Thing({ paint, children }: ThingProps) {
  return (
    <div data-block="" style={{ ...CELL, paddingInline: 'var(--ts-own-side)', whiteSpace: 'nowrap', ...paint }}>
      <Text kind="label">{children}</Text>
    </div>
  )
}

function Nest({ depth, children }: NestProps) {
  if (depth === 0) return <Thing>{children}</Thing>
  return (
    <div data-block="" style={CELL}>
      <div data-place="in" data-ground="fill" style={{ padding: 'var(--ts-fit-inset)' }}>
        <Nest depth={depth - 1}>{children}</Nest>
      </div>
    </div>
  )
}

function Surface({ level, mode, size, corners, children }: SurfaceProps) {
  return (
    <div data-block="" data-mode={mode} data-size={size} data-corners={corners} style={{ ...SURFACES[level], borderRadius: 'var(--ts-shape-surface)' }}>
      <div data-place="free" data-ground={level} style={STACK}>
        {children}
      </div>
    </div>
  )
}

function Fill({ place, children }: InsideProps & { readonly place: 'in' | 'free' }) {
  return (
    <div data-block="" style={{ background: 'var(--ts-state-1)', borderRadius: 'var(--ts-shape-surface)' }}>
      <div data-place={place} data-ground="fill" style={STACK}>
        {children}
      </div>
    </div>
  )
}

function Fills({ depth, children }: NestProps) {
  return (
    <Fill place="free">
      <Thing paint={{ background: 'var(--ts-state-2-solid)' }}>Chosen</Thing>
      <Thing paint={SURFACES.tile}>Raised</Thing>
      {depth > 1 ? <Fills depth={depth - 1}>{children}</Fills> : children}
    </Fill>
  )
}

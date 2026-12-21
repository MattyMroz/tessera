import type { ReactNode } from 'react'

const TILE = 'M12 0C21.4 0 24 2.6 24 12S21.4 24 12 24 0 21.4 0 12 2.6 0 12 0Z'

function Mark({ children }: { readonly children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-full">
      {children}
    </svg>
  )
}

export function JoinedT() {
  return (
    <Mark>
      <path
        fillRule="evenodd"
        d={`${TILE}M7.5 6.25a2 2 0 0 0 0 4h.75a1.75 1.75 0 0 1 1.75 1.75v4.25a2 2 0 0 0 4 0V12a1.75 1.75 0 0 1 1.75-1.75h.75a2 2 0 0 0 0-4Z`}
      />
    </Mark>
  )
}

export function SlidingTile() {
  return (
    <Mark>
      <path fillRule="evenodd" d={`${TILE}M8.75 6.5a5.5 5.5 0 0 0 0 11h1.5a5.5 5.5 0 0 0 0-11Z`} />
      <path opacity="0.45" d="M14.9 6.5h.35a5.5 5.5 0 0 1 0 11h-.35a7.2 7.2 0 0 0 0-11Z" />
    </Mark>
  )
}

export function Mosaic() {
  return (
    <Mark>
      <path d="M4 1h16a3 3 0 0 1 3 3v1.5a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3Z" />
      <path d="M12 10a3.25 3.25 0 0 1 3.25 3.25v6.5a3.25 3.25 0 0 1-6.5 0v-6.5A3.25 3.25 0 0 1 12 10Z" />
      <path opacity="0.3" d="M4.1 10a3.1 3.1 0 1 1 0 6.2 3.1 3.1 0 0 1 0-6.2ZM19.9 10a3.1 3.1 0 1 1 0 6.2 3.1 3.1 0 0 1 0-6.2Z" />
    </Mark>
  )
}

export function FourTiles() {
  return (
    <Mark>
      <path d="M4.25 1h3.5A3.25 3.25 0 0 1 11 4.25v3.5A3.25 3.25 0 0 1 7.75 11h-3.5A3.25 3.25 0 0 1 1 7.75v-3.5A3.25 3.25 0 0 1 4.25 1ZM4.25 13h3.5A3.25 3.25 0 0 1 11 16.25v3.5A3.25 3.25 0 0 1 7.75 23h-3.5A3.25 3.25 0 0 1 1 19.75v-3.5A3.25 3.25 0 0 1 4.25 13ZM16.25 13h3.5A3.25 3.25 0 0 1 23 16.25v3.5A3.25 3.25 0 0 1 19.75 23h-3.5A3.25 3.25 0 0 1 13 19.75v-3.5A3.25 3.25 0 0 1 16.25 13Z" />
      <path opacity="0.45" d="M18 1a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z" />
    </Mark>
  )
}

export const LOGOS = [
  { id: 'A', title: 'Joined T', Shown: JoinedT, good: 'One tile with a T whose arms run into the stem on a curve, the same curve as in the folder tabs.', bad: 'Reads as a letter first and as a tile second.' },
  { id: 'B', title: 'Sliding tile', Shown: SlidingTile, good: 'Shows what the library does: a tile on its way in a track.', bad: 'Close to the icon of a switch.' },
  { id: 'C', title: 'Mosaic', Shown: Mosaic, good: 'Four tiles of three shapes fit into one T.', bad: 'Small parts blur at 16 px.' },
  { id: 'D', title: 'Four tiles', Shown: FourTiles, good: 'Plain and easy to remember, one tile is different on purpose.', bad: 'Many products use a grid of four.' },
] as const

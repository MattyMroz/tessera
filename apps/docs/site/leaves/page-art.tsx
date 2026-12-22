import type { ReactNode } from 'react'
import type { PageKind } from './issue'

// ── Constants ─────────────────────────────────────────────────────────────────

const LINES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const
const PICTURE = 'M0 26 12 13l9 9 6-6 15 14v2H0Z'
const FAR_HOUSES = 'M0 74h22V52h18v22h14V40h26v34h16V56h24v18h20V46h22v28h18V58h20v16h20v66H0Z'
const NEAR_HOUSES =
  'M0 96h26V78h34v18h12V66l17-13 17 13v30h18V82h30v14h14V70h36v26h16v44H0ZM10 108v10h7v-10ZM34 88v10h7V88ZM46 88v10h7V88ZM34 106v10h7v-10ZM80 74v11h7V74ZM93 74v11h7V74ZM80 94v11h7V94ZM93 94v11h7V94ZM128 92v10h7V92ZM140 110v10h7v-10ZM176 80v10h7V80ZM190 80v10h7V80ZM176 98v10h7V98Z'
const FLAKES = [
  [18, 22],
  [44, 12],
  [70, 26],
  [102, 14],
  [122, 30],
  [186, 20],
  [206, 36],
  [30, 40],
  [152, 44],
] as const

// ── Strokes ───────────────────────────────────────────────────────────────────

function Lines({ x, y, width, count }: { readonly x: number; readonly y: number; readonly width: number; readonly count: number }) {
  return LINES.slice(0, count).map((line) => <rect key={line} x={x} y={y + line * 4} width={line === count - 1 ? width * 0.6 : width} height="1.5" rx="0.75" opacity="0.35" />)
}

function Picture({ y, height }: { readonly y: number; readonly height: number }) {
  return (
    <svg x="9" y={y} width="42" height={height} viewBox="0 0 42 32" preserveAspectRatio="xMidYMax slice">
      <rect width="42" height="32" opacity="0.14" />
      <circle cx="31" cy="9" r="3.5" opacity="0.3" />
      <path d={PICTURE} opacity="0.35" />
    </svg>
  )
}

const DRAWINGS: Readonly<Record<PageKind, ReactNode>> = {
  cover: (
    <>
      <rect x="9" y="10" width="42" height="7" rx="1" opacity="0.8" />
      <Picture y={23} height={46} />
    </>
  ),
  contents: (
    <>
      <rect x="9" y="10" width="22" height="4" rx="1" opacity="0.8" />
      <Lines x={9} y={21} width={42} count={10} />
    </>
  ),
  letter: (
    <>
      <rect x="9" y="10" width="28" height="4" rx="1" opacity="0.8" />
      <Lines x={9} y={21} width={42} count={8} />
      <path d="M9 64c4-5 6 4 10-1s5 3 9-1" fill="none" stroke="currentColor" opacity="0.6" />
    </>
  ),
  story: (
    <>
      <rect x="9" y="10" width="32" height="4" rx="1" opacity="0.8" />
      <Picture y={19} height={22} />
      <Lines x={9} y={46} width={19} count={6} />
      <Lines x={32} y={46} width={19} count={6} />
    </>
  ),
  photo: (
    <>
      <Picture y={10} height={48} />
      <Lines x={9} y={63} width={30} count={2} />
    </>
  ),
}

// ── Art ───────────────────────────────────────────────────────────────────────

export function PageArt({ kind }: { readonly kind: PageKind }) {
  return (
    <svg viewBox="0 0 60 80" fill="currentColor" aria-hidden="true" className="block h-full">
      <rect width="60" height="80" rx="3" opacity="0.05" />
      {DRAWINGS[kind]}
    </svg>
  )
}

export function PicturePlate({ height }: { readonly height: number }) {
  return (
    <svg viewBox="0 0 220 140" preserveAspectRatio="xMidYMax slice" fill="currentColor" aria-hidden="true" className="block w-full" style={{ height }}>
      <rect width="220" height="140" opacity="0.08" />
      <circle cx="160" cy="28" r="10" opacity="0.14" />
      <path d={FAR_HOUSES} opacity="0.12" />
      <path d={NEAR_HOUSES} fillRule="evenodd" opacity="0.5" />
      {FLAKES.map(([x, y]) => (
        <circle key={`${x} ${y}`} cx={x} cy={y} r="1.2" opacity="0.3" />
      ))}
    </svg>
  )
}

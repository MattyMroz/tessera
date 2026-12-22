'use client'

import { ImageCompare } from '@mattymroz/tessera/image-compare'

const ORIGINAL =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 300' font-family='sans-serif'%3E%3Cpath fill='%23d4d4da' d='M0 0h480v300H0z'/%3E%3Cpath fill='%2386868f' d='m0 230 110-120 80 70 70-60 220 140v40H0z'/%3E%3Cellipse cx='150' cy='84' rx='112' ry='52' fill='%23fff' stroke='%23141417' stroke-width='3'/%3E%3Ctext x='150' y='80' text-anchor='middle' font-size='21' font-weight='700' fill='%23141417'%3EGdzie jest%3C/text%3E%3Ctext x='150' y='105' text-anchor='middle' font-size='21' font-weight='700' fill='%23141417'%3Elist%3F%3C/text%3E%3C/svg%3E"
const TRANSLATED =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 300' font-family='sans-serif'%3E%3Cpath fill='%23d4d4da' d='M0 0h480v300H0z'/%3E%3Cpath fill='%2386868f' d='m0 230 110-120 80 70 70-60 220 140v40H0z'/%3E%3Cellipse cx='150' cy='84' rx='112' ry='52' fill='%23fff' stroke='%23141417' stroke-width='3'/%3E%3Ctext x='150' y='80' text-anchor='middle' font-size='21' font-weight='700' fill='%23141417'%3EWhere is%3C/text%3E%3Ctext x='150' y='105' text-anchor='middle' font-size='21' font-weight='700' fill='%23141417'%3Ethe letter%3F%3C/text%3E%3C/svg%3E"

const PAGE = {
  before: { src: ORIGINAL, alt: 'The page in Polish: Gdzie jest list?', label: 'Polish' },
  after: { src: TRANSLATED, alt: 'The page in English: Where is the letter?', label: 'English' },
}

export function Preview() {
  return (
    <div className="w-full max-w-120">
      <ImageCompare aria-label="Page 7, Polish and English" defaultShare={32} {...PAGE} />
    </div>
  )
}

export function Slide() {
  return <ImageCompare aria-label="Drag to compare" {...PAGE} />
}

export function Hold() {
  return <ImageCompare variant="hold" aria-label="Hold to see the Polish page" {...PAGE} />
}

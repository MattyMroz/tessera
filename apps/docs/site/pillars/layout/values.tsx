import { length, plain, type Draw } from '../value-samples'
import { Painted } from '../paint'
import type { ValueTableProps } from '../value-table'

const tracks: Draw = (name) => (
  <Painted data-value={name} data-read={name} className="grid h-6 w-16 gap-0.5" paint={{ gridTemplateColumns: '--_tracks' }} values={{ '--_tracks': 'repeat(4, 1fr)' }}>
    {[0, 1, 2, 3].map((track) => (
      <Painted key={track} className="block" paint={{ background: '--ts-color-quaternary-label', borderRadius: '--ts-shape-stroke' }} />
    ))}
  </Painted>
)

const ratio: Draw = (name) => (
  <Painted data-ratio="photo" className="block">
    <Painted data-value={name} data-read="aspect-ratio" className="block w-14" paint={{ aspectRatio: name, background: '--ts-color-quaternary-label', borderRadius: '--ts-shape-stroke' }} />
  </Painted>
)

export const LAYOUT_VALUES: Omit<ValueTableProps, 'pillar'> = {
  at: { axis: 'density', label: 'Density of the values below', titles: { compact: 'Compact', snug: 'Snug', default: 'Default', relaxed: 'Relaxed', spacious: 'Spacious' } },
  groups: [
    {
      title: 'Tiles',
      values: {
        '--ts-layout-tile-columns': { draw: tracks, text: 'As many columns as fit, never more than you ask for.', used: 'bento' },
        '--ts-layout-tile-row': { draw: plain, text: 'A row is as tall as a tile is wide at least, and grows with its content.', used: 'bento' },
        '--ts-layout-tile-double': { draw: plain, text: 'A wide or a tall tile takes two places.', used: 'bento' },
        '--ts-layout-ratio': { draw: ratio, text: 'The shape of a picture, kept before it arrives. Read here for a photo.', used: 'picture' },
      },
    },
    {
      title: 'Islands',
      values: {
        '--ts-layout-sidebar': { draw: length, text: 'The wide sidebar. It is the same at every density, so the page beside it does not jump.', used: 'sidebar' },
        '--ts-layout-panel-gap': { draw: length, text: 'Between two panels. You grab the edge here.', used: 'splitter' },
        '--ts-layout-leaf-gap': { draw: length, text: 'Between two leaves, side by side, and around all of them.', used: 'leaves' },
        '--ts-layout-leaf-rim': { draw: length, text: 'Between two leaves, one above the other, and around the tabs in a leaf.', used: 'leaves' },
      },
    },
  ],
}

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@mattymroz/tessera/table'
import type { Metadata } from 'next'
import { DocPage, DocSection } from '../../../../site/page-parts'
import { LinkButton } from '../../../../site/link-button'

export const metadata: Metadata = { title: 'Pillars' }

const SECTIONS = [
  { id: 'nine', title: 'Nine pillars' },
  { id: 'order', title: 'Who reads whom' },
  { id: 'values', title: 'All values' },
]

const PILLARS = [
  ['Color', 'Names for every role: label, background, tint, danger. Text on a fill is white, and black only where the fill is light.', 'mode, accent, neutral'],
  ['Type', 'Families, text sizes and line heights.', 'typeset'],
  ['Space', 'Distances inside cards, popovers and groups.', 'density'],
  ['Size', 'Five heights with their text, icon, gap and stroke: 16, 20, 24, 28, 36 px.', 'size'],
  ['Shape', 'Corners. An inner corner is the outer one minus the distance between them, and the padding grows by a quarter of the radius.', 'corners, curve'],
  ['Depth', 'Sunken, base, raised, overlay and modal: a background with a shadow, without outlines.', 'material, neon'],
  ['State', 'One ladder for rest, hover and press, the same for every control.', 'platform'],
  ['Focus', 'One ring, shown for the keyboard only.', '–'],
  ['Motion', 'Every time and curve, the press, and the sliding of the pill.', 'motion, sliding'],
] as const

export default function PillarsPage() {
  return (
    <DocPage title="Pillars" summary="Nine files hold every number and color in Tessera. An element never brings its own." sections={SECTIONS}>
      <DocSection id="nine" title="Nine pillars">
        <Table aria-label="Pillars">
          <TableHead>
            <TableRow>
              <TableHeader>Pillar</TableHeader>
              <TableHeader>What it decides</TableHeader>
              <TableHeader>Theme choices</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {PILLARS.map(([name, text, axes]) => (
              <TableRow key={name}>
                <TableCell>{name}</TableCell>
                <TableCell>{text}</TableCell>
                <TableCell>{axes}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DocSection>
      <DocSection id="order" title="Who reads whom">
        <p>Color, type, space and motion stand on their own. Size reads them, shape reads size, depth reads shape, and state and focus come last. No pillar reads one that comes after it.</p>
      </DocSection>
      <DocSection id="values" title="All values" text="The lab draws every value of every pillar in the current theme.">
        <div>
          <LinkButton href="/lab/foundation" variant="outline">
            Open the lab
          </LinkButton>
        </div>
      </DocSection>
    </DocPage>
  )
}

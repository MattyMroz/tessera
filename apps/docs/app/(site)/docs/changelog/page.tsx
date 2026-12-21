import type { Metadata } from 'next'
import { Bullets, DocPage, DocSection } from '../../../../site/page-parts'

export const metadata: Metadata = { title: 'Changelog' }

const ENTRIES = [
  {
    id: 'december-2026',
    title: 'December 2026',
    text: 'Not released yet.',
    items: [
      'This site, with a page for every element.',
      'Sliding: the front edge of a pill leads and the back edge follows. Three other styles and a switch for each element.',
      'Slider: the name and the value stand above the track, the value can be typed, and a range has two grips.',
      'New elements for navigation, progress, loading, numbers, trees and resizable panels.',
      'Shorter imports: @mattymroz/tessera/button.',
      'Text on a colored fill is white or black by its measured contrast.',
      'TypeScript 7.1, Next.js 16.5, Base UI 1.10.',
    ],
  },
  {
    id: 'november-2026',
    title: 'November 2026',
    text: 'Not released.',
    items: ['Checkbox, radio, switch, select, menus and the menubar.', 'One tooltip that travels along a toolbar.', 'One scale of motion times for every element.'],
  },
]

export default function ChangelogPage() {
  return (
    <DocPage title="Changelog" summary="What changed in Tessera, newest first." sections={ENTRIES.map(({ id, title }) => ({ id, title }))}>
      {ENTRIES.map(({ id, title, text, items }) => (
        <DocSection key={id} id={id} title={title} text={text}>
          <Bullets items={items} />
        </DocSection>
      ))}
    </DocPage>
  )
}

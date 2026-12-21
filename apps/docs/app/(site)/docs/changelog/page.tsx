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
      'Sliding: in a row the front edge of a pill leads and the back edge follows, in a column the pill travels rigid. Three other styles and a switch for each element.',
      'Tooltip: the bubble of a bar stretches along it like a pill, and the first one can appear in four ways.',
      'Tabs like folders: the open tab and the panel are one shape.',
      'Slider: the name and the value stand above the track, the value can be typed or dragged, and a range has two grips.',
      'Textarea: a handle that makes it taller, and a counter.',
      'New elements for navigation, progress, loading, numbers, colors, trees, scrolling and resizable panels.',
      'Shorter imports: @mattymroz/tessera/button.',
      'Calmer colors for danger, warning, success and info.',
      'Text on a colored fill is white, and black only where the fill is light.',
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

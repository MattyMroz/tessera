import type { Metadata } from 'next'
import { DocPage, DocSection } from '../../../../site/page-parts'
import { SourceCode } from '../../../../site/source-code'
import { ThemePanel } from '../../../../site/theme-panel'

export const metadata: Metadata = { title: 'Theming' }

const SECTIONS = [
  { id: 'live', title: 'Try it live' },
  { id: 'app', title: 'A theme for an app' },
  { id: 'part', title: 'A part of a page' },
]

const APP = `import type { Theme } from '@mattymroz/tessera/theme/theme'

export const reader: Theme = {
  accent: 'violet',
  corners: 'lg',
  density: 'default',
  sliding: 'stretch',
}`

const PART = `<div data-size="sm" data-corners="md" data-sliding="glide">
  <Toolbar />
</div>`

export default function ThemingPage() {
  return (
    <DocPage title="Theming" summary="A theme is a short list of choices. The pillars work out every number and color from it." sections={SECTIONS}>
      <DocSection id="live" title="Try it live" text="The choices apply to the whole site and stay in this browser.">
        <ThemePanel />
      </DocSection>
      <DocSection id="app" title="A theme for an app" text="Black and white is the default. One line changes the accent everywhere.">
        <SourceCode title="theme.ts" code={APP} />
      </DocSection>
      <DocSection id="part" title="A part of a page" text="Size, density, corners, curve, motion and sliding can change for one part. Color belongs to the whole page.">
        <SourceCode code={PART} />
      </DocSection>
    </DocPage>
  )
}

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
  accent: '#7c3aed',
  corners: 'lg',
  density: 'default',
  sliding: 'stretch',
}`

const PART = `<div data-size="sm" data-corners="md" data-sliding="glide">
  <Toolbar />
</div>

<section data-mode="dark" data-accent="teal" data-neutral="k2">
  <Player />
</section>`

export default function ThemingPage() {
  return (
    <DocPage title="Theming" summary="A theme is a short list of choices. The pillars work out every number and color from it." sections={SECTIONS}>
      <DocSection id="live" title="Try it live" text="The choices apply to the whole site and stay in this browser.">
        <ThemePanel />
      </DocSection>
      <DocSection id="app" title="A theme for an app" text="Black and white is the default. An accent is a name from the list above or any color of CSS, and one line changes it everywhere.">
        <SourceCode title="theme.ts" code={APP} />
      </DocSection>
      <DocSection
        id="part"
        title="A part of a page"
        text="Size, density, corners, curve, motion and sliding can change one by one. The three choices of color stand together, because each of them alone leaves some colors behind."
      >
        <SourceCode code={PART} />
      </DocSection>
    </DocPage>
  )
}

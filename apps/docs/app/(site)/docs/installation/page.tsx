import type { Metadata } from 'next'
import { DocPage, DocSection } from '../../../../site/page-parts'
import { SourceCode } from '../../../../site/source-code'

export const metadata: Metadata = { title: 'Installation' }

const SECTIONS = [
  { id: 'package', title: 'Add the package' },
  { id: 'styles', title: 'Import the styles' },
  { id: 'theme', title: 'Set the theme' },
  { id: 'first', title: 'First element' },
  { id: 'lint', title: 'Lint rules' },
]

const LINK = `# in the Tessera repository
bun link

# in your project
bun link @mattymroz/tessera`

const STYLES = `@import 'tailwindcss';
@import '@mattymroz/tessera/tessera.css';
@import '@mattymroz/tessera/tailwind.css';`

const THEME = `import { mangashift } from '@mattymroz/tessera/theme/mangashift'
import { ThemeScript } from '@mattymroz/tessera/theme/theme-script'

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript theme={mangashift} />
      </head>
      <body data-recipe="surface" data-variant="page">
        {children}
      </body>
    </html>
  )
}`

const FIRST = `import { Button } from '@mattymroz/tessera/button'

export function Save() {
  return <Button variant="solid">Save changes</Button>
}`

const LINT = `import tessera from '@mattymroz/tessera/eslint'

export default [tessera.configs.recommended]`

export default function InstallationPage() {
  return (
    <DocPage title="Installation" summary="React 19 and Tailwind CSS 4. Works with Next.js, Vite and Tauri." sections={SECTIONS}>
      <DocSection id="package" title="Add the package" text="The package is not published yet, so link the local folder. A change in Tessera shows up in your app at once.">
        <SourceCode title="terminal" code={LINK} />
      </DocSection>
      <DocSection id="styles" title="Import the styles" text="Tailwind lays out your pages. Every look comes from Tessera.">
        <SourceCode title="globals.css" code={STYLES} />
      </DocSection>
      <DocSection id="theme" title="Set the theme" text="The script applies the saved mode before the first paint, so the page never flashes.">
        <SourceCode title="layout.tsx" code={THEME} />
      </DocSection>
      <DocSection id="first" title="First element">
        <SourceCode code={FIRST} />
      </DocSection>
      <DocSection id="lint" title="Lint rules" text="They stop local colors, radii and shadows, a second button or field built next to the one from Tessera, and buttons that touch each other.">
        <SourceCode title="eslint.config.js" code={LINT} />
      </DocSection>
    </DocPage>
  )
}

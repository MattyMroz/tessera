import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import type { ReactNode } from 'react'
import { SourceCode } from '../source-code'
import { AccentChoice } from '../theme-choices'
import { AxisChoice } from './axis-choice'

// ── Constants ─────────────────────────────────────────────────────────────────

const MODES = { light: 'Light', dark: 'Dark', system: 'System' } as const
const BLACKS = { k1: 'Violet', k2: 'Neutral', k3: 'Blue', k4: 'Deep' } as const

const APP = `import type { Theme } from '@mattymroz/tessera/theme/theme'

export const reader: Theme = { accent: '#7c3aed' }`

const PERSON = `const { setChoice } = useTheme(reader)

const pick = (color: string) => {
  if (isAccentColor(color)) setChoice('accent', color)
}`

const PART = `<section data-mode="dark" data-accent="teal" data-neutral="k2">…</section>

<section data-mode="light" data-accent="custom" data-neutral="k2" style="--ts-in-color-accent: #7c3aed">…</section>`

const LIBRARY = `cd packages/tessera
bun run generate:colors
cd ../..
bunx vitest run test/guards/colors.test.ts`

// ── Ways ──────────────────────────────────────────────────────────────────────

function Way({ title, text, children }: { readonly title: string; readonly text: string; readonly children: ReactNode }) {
  return (
    <section aria-label={title} className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <Heading level={3}>{title}</Heading>
        <Text as="p" variant="description">
          {text}
        </Text>
      </div>
      {children}
    </section>
  )
}

export function ColorChange() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-start gap-x-8 gap-y-card">
        <AccentChoice />
        <div className="flex flex-col gap-card">
          <AxisChoice axis="mode" label="Mode" titles={MODES} />
          <AxisChoice axis="neutral" label="Tint of black in the dark mode" titles={BLACKS} />
        </div>
      </div>
      <Way title="For an app" text="A name from the list or any color of CSS. The label on it, the ring and the soft fill come from it by one rule.">
        <SourceCode title="theme.ts" code={APP} />
      </Way>
      <Way title="By the person who uses it" text="The choice stays in the browser and is there before the first frame. A text that is not a color is refused.">
        <SourceCode title="settings.tsx" code={PERSON} />
      </Way>
      <Way title="For a part of a page" text="Mode, accent and black stand together on one element, because one of them alone leaves some colors behind. A menu or a window opened from there takes the colors of the page.">
        <SourceCode title="page.html" code={PART} />
      </Way>
      <Way title="For the whole library" text="Every color stands in scripts/palette.ts. The first command writes the pillar from it, the second names every pair that you can no longer read.">
        <SourceCode title="terminal" code={LIBRARY} />
      </Way>
    </div>
  )
}

import type { Metadata } from 'next'
import { DocPage, DocSection } from '../../../../site/page-parts'
import { DarkChoices } from '../../../lab/proposals/dark/choices'

export const metadata: Metadata = { title: 'Dark mode' }

const SECTIONS = [{ id: 'ways', title: 'Four ways' }]

export default function DarkPage() {
  return (
    <DocPage title="Dark mode" summary="One card and one window, four ways. How black should the surfaces be, and should a chosen option be gray or white?" sections={SECTIONS}>
      <DocSection id="ways" title="Four ways" text="Turn the dark mode on to compare. The site uses A until one is chosen.">
        <DarkChoices />
      </DocSection>
    </DocPage>
  )
}

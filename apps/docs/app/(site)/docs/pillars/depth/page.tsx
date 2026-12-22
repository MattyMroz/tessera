import type { Metadata } from 'next'
import { AxisChoice } from '../../../../../site/pillars/axis-choice'
import { DepthChoices } from '../../../../../site/pillars/depth/choices'
import { DEPTH_PAIRS } from '../../../../../site/pillars/depth/pairs'
import { DepthPreview } from '../../../../../site/pillars/depth/preview'
import { TwoModes } from '../../../../../site/pillars/depth/two-modes'
import { DEPTH_VALUES } from '../../../../../site/pillars/depth/values'
import { PillarPage } from '../../../../../site/pillars/pillar-page'
import { SourceCode } from '../../../../../site/source-code'

export const metadata: Metadata = { title: 'Depth' }

const MATERIALS = { solid: 'Solid', translucent: 'Frosted' }
const NEON = { off: 'Off', mini: 'Small', full: 'Full' }

const CHANGE = `<html data-material="translucent" data-neon="mini">

<Card>…</Card>

<Card level="base">…</Card>`

export default function DepthPage() {
  return (
    <PillarPage
      name="depth"
      preview={<DepthPreview />}
      rule={{ text: 'The higher a thing stands, the further its shadow reaches. In dark a shadow is hardly seen, so the fill gets lighter instead.', content: <TwoModes /> }}
      pairs={DEPTH_PAIRS}
      versions={<DepthChoices />}
      values={DEPTH_VALUES}
      change={{
        text: 'An element picks its level by itself. The theme chooses the material and the neon. The switches here change this whole site.',
        content: (
          <>
            <div className="flex flex-wrap gap-x-8 gap-y-card">
              <AxisChoice axis="material" label="Popovers and windows" titles={MATERIALS} />
              <AxisChoice axis="neon" label="Neon" titles={NEON} />
            </div>
            <SourceCode code={CHANGE} />
          </>
        ),
      }}
    />
  )
}

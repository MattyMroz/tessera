import { Avatar } from '@mattymroz/tessera/avatar'
import { Button } from '@mattymroz/tessera/button'
import { Link } from '@mattymroz/tessera/link'
import { PreviewCard, PreviewCardGroup, PreviewCardHeader, PreviewCardMedia } from '@mattymroz/tessera/preview-card'
import { Text } from '@mattymroz/tessera/text'
import * as demos from '../../../../content/preview-card/demos'
import { Edge, LONG } from '../edge'
import { ADDRESS, TALL } from '../overflow-texts'

const SIDES = ['bottom', 'top', 'right', 'left'] as const

export function PreviewCardEdge() {
  return (
    <Edge data-edge-component="preview-card" title="Preview card">
      <div data-testid="demos" className="flex flex-col items-start gap-dialog">
        {Object.entries(demos).map(([name, Demo]) => (
          <div key={name} data-demo={name}>
            <Demo />
          </div>
        ))}
      </div>
      <PreviewCardGroup>
        <div className="flex flex-wrap gap-group">
          <PreviewCard content={<PreviewCardHeader title="A" />}>
            <Link href="#a">A</Link>
          </PreviewCard>
          <PreviewCard content={<PreviewCardHeader avatar={<Avatar alt="">A</Avatar>} title={LONG} description={ADDRESS} />}>
            <Link href="#long">{LONG}</Link>
          </PreviewCard>
          <PreviewCard
            content={
              <>
                <PreviewCardMedia src="missing.png" />
                <PreviewCardHeader title="The picture is missing" />
                <Text as="p">{TALL}</Text>
              </>
            }
          >
            <Button variant="outline">Taller than the window</Button>
          </PreviewCard>
        </div>
      </PreviewCardGroup>
      <div className="flex flex-wrap gap-group">
        {SIDES.map((side) => (
          <PreviewCard key={side} side={side} content={<PreviewCardHeader title={side} description={LONG} />}>
            <Button variant="soft">{side}</Button>
          </PreviewCard>
        ))}
      </div>
    </Edge>
  )
}

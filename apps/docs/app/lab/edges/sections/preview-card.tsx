import { Avatar } from '@mattymroz/tessera/avatar'
import { Button } from '@mattymroz/tessera/button'
import { Link } from '@mattymroz/tessera/link'
import { PreviewCard, PreviewCardGroup, PreviewCardHeader, PreviewCardMedia } from '@mattymroz/tessera/preview-card'
import { Text } from '@mattymroz/tessera/text'
import { Edge, LONG } from '../edge'
import { ADDRESS, TALL } from '../overflow-texts'

const SIDES = ['bottom', 'top', 'right', 'left'] as const

export function PreviewCardEdge() {
  return (
    <Edge data-edge-component="preview-card" title="Preview card">
      <PreviewCardGroup>
        <div className="flex flex-wrap items-center gap-group">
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
          <PreviewCard key={side} side={side} content={<PreviewCardHeader title={`On the ${side}`} description={LONG} />}>
            <Button variant="soft">{side}</Button>
          </PreviewCard>
        ))}
      </div>
    </Edge>
  )
}

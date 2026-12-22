import { Bento, BentoItem } from '@mattymroz/tessera/bento'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Edge, LONG } from '../edge'

const ADDRESS = 'https://example.com/projects/atlas/chapters/twelve/pages/38?mode=strip&zoom=125'

export function BentoEdge() {
  return (
    <Edge data-edge-component="bento" title="Bento">
      <div className="w-full">
        <Bento>
          <BentoItem>
            <Card>A</Card>
          </BentoItem>
          <BentoItem wide>
            <Card>
              <CardHeader level={3} title={LONG} description={ADDRESS} />
            </Card>
          </BentoItem>
          <BentoItem tall>
            <Card>{ADDRESS}</Card>
          </BentoItem>
          <BentoItem wide tall>
            <Card>{LONG}</Card>
          </BentoItem>
          <BentoItem>
            <Card>{LONG}</Card>
          </BentoItem>
        </Bento>
      </div>
      <div className="w-full">
        <Bento columns={2}>
          <BentoItem>
            <Card>One card alone</Card>
          </BentoItem>
        </Bento>
      </div>
    </Edge>
  )
}

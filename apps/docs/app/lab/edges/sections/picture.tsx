import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Picture } from '@mattymroz/tessera/picture'
import { Edge, LONG } from '../edge'

const TALL = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 400' width='40' height='400'%3E%3Cpath fill='%2386868f' d='M0 0h40v400H0z'/%3E%3C/svg%3E"
const BROKEN = 'data:image/png;base64,AAAA'

export function PictureEdge() {
  return (
    <Edge data-edge-component="picture" title="Picture">
      <div className="w-20">
        <Picture src={undefined} alt="Not known yet" ratio="square" />
      </div>
      <div className="w-20">
        <Picture src={BROKEN} alt="Broken" />
      </div>
      <div className="w-40">
        <Picture src={TALL} alt="A very tall one, whole" ratio="square" fit="contain" />
      </div>
      <div className="w-40">
        <Picture src={TALL} alt="A very tall one, cut" ratio="wide" caption={LONG} />
      </div>
      <div className="w-60 max-w-full">
        <Card>
          <Picture edge src={TALL} alt="At the top of a card" ratio="wide" />
          <CardHeader level={3} title={LONG} />
          <Picture edge src={BROKEN} alt="At the bottom of a card" ratio="wide" />
        </Card>
      </div>
    </Edge>
  )
}

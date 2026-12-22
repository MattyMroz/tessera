import { Banner } from '@mattymroz/tessera/banner'
import { Button } from '@mattymroz/tessera/button'
import { Edge, LONG } from '../edge'

export function BannerEdge() {
  return (
    <Edge data-edge-component="banner" title="Banner">
      <Banner aria-label="One character">A</Banner>
      <Banner variant="edge" aria-label="A long one" action={<Button variant="raised">{LONG}</Button>}>
        {LONG}
      </Banner>
    </Edge>
  )
}

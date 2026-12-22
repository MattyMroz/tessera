import { ImageCompare } from '@mattymroz/tessera/image-compare'
import { Edge, LONG } from '../edge'

const GRAY = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20'%3E%3Cpath fill='%2386868f' d='M0 0h40v20H0z'/%3E%3C/svg%3E"
const DARK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20'%3E%3Cpath fill='%233c3c43' d='M0 0h40v20H0z'/%3E%3C/svg%3E"

export function ImageCompareEdge() {
  return (
    <Edge data-edge-component="image-compare" title="Image compare">
      <ImageCompare aria-label="Long labels" before={{ src: GRAY, alt: 'Gray', label: LONG }} after={{ src: DARK, alt: 'Dark', label: 'B' }} />
      <ImageCompare variant="hold" aria-label="Held" before={{ src: GRAY, alt: 'Gray' }} after={{ src: DARK, alt: 'Dark' }} />
    </Edge>
  )
}

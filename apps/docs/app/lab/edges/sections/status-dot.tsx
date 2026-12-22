import { StatusDot } from '@mattymroz/tessera/status-dot'
import { Edge, LONG } from '../edge'

export function StatusDotEdge() {
  return (
    <Edge data-edge-component="status-dot" title="Status dot">
      <StatusDot size="xs">A</StatusDot>
      <StatusDot size="xl" variant="ring" tone="danger">
        {LONG}
      </StatusDot>
      <StatusDot variant="minus">{LONG}</StatusDot>
      <StatusDot variant="live" aria-label="Going on" />
    </Edge>
  )
}

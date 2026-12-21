import { Button } from '@mattymroz/tessera/button'
import { Kbd } from '@mattymroz/tessera/kbd'
import { Tooltip } from '@mattymroz/tessera/tooltip'
import { Edge } from '../edge'

export function KbdEdge() {
  return (
    <Edge data-edge-component="kbd" title="Kbd">
      <Kbd size="xs">K</Kbd>
      <Kbd>Backspace</Kbd>
      <Kbd keys={['Ctrl', 'Alt', 'Shift', 'PageDown']} />
      <Kbd size="xl">Esc</Kbd>
      <Tooltip
        content={
          <>
            Find <Kbd size="xs" keys={['Ctrl', 'F']} />
          </>
        }
      >
        <Button variant="ghost">Find</Button>
      </Tooltip>
    </Edge>
  )
}

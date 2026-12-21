import { Button } from '@mattymroz/tessera/button'
import { Kbd } from '@mattymroz/tessera/kbd'
import { Tooltip } from '@mattymroz/tessera/tooltip'
import { Edge, LONG } from '../edge'

const SHORTCUT = ['Ctrl', 'Alt', 'Shift', 'PageDown'] as const

export function KbdEdge() {
  return (
    <Edge data-edge-component="kbd" title="Kbd">
      <Kbd size="xs">K</Kbd>
      <Kbd>Backspace</Kbd>
      <Kbd keys={SHORTCUT} />
      <Kbd variant="apart" keys={SHORTCUT} />
      <Kbd variant="plus" keys={SHORTCUT} />
      <Kbd keys={[LONG, 'K']} />
      <Kbd variant="plus" keys={[LONG, 'K']} />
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

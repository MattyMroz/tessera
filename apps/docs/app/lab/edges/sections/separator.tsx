import { Separator } from '@mattymroz/tessera/separator'
import { Text } from '@mattymroz/tessera/text'
import { Edge, LONG } from '../edge'

export function SeparatorEdge() {
  return (
    <Edge data-edge-component="separator" title="Separator">
      <div className="w-full">
        <Separator />
      </div>
      <div className="w-full">
        <Separator>A</Separator>
      </div>
      <div className="w-full">
        <Separator>{LONG}</Separator>
      </div>
      <div className="flex w-full items-center gap-group">
        <Text>A</Text>
        <Separator orientation="vertical" />
        <Text>{LONG}</Text>
        <Separator orientation="vertical" />
        <Text>B</Text>
      </div>
    </Edge>
  )
}

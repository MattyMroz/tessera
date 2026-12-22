import { Card, CardHeader } from '@mattymroz/tessera/card'
import { NumberField } from '@mattymroz/tessera/number-field'
import { Swatch, SwatchGroup } from '@mattymroz/tessera/swatch'
import { ACCENT_COLORS } from '@mattymroz/tessera/theme/accents'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import AlignCenter from 'lucide-react/icons/align-center'
import AlignLeft from 'lucide-react/icons/align-left'
import AlignRight from 'lucide-react/icons/align-right'
import Blend from 'lucide-react/icons/blend'
import RotateCw from 'lucide-react/icons/rotate-cw'

const FILLS = ['contrast', 'red', 'amber', 'green', 'sky', 'violet', 'pink'] as const

const ALIGNMENTS = [
  { value: 'left', label: 'Align left', icon: <AlignLeft /> },
  { value: 'center', label: 'Align center', icon: <AlignCenter /> },
  { value: 'right', label: 'Align right', icon: <AlignRight /> },
] as const

export function ShapeFields() {
  return (
    <div className="flex flex-col gap-group">
      <div className="grid grid-cols-2 gap-group">
        <NumberField aria-label="X" start="X" defaultValue={120} />
        <NumberField aria-label="Y" start="Y" defaultValue={48} />
        <NumberField aria-label="Width" start="W" min={1} defaultValue={320} />
        <NumberField aria-label="Height" start="H" min={1} defaultValue={180} />
        <NumberField aria-label="Rotation" start={<RotateCw />} unit="°" min={-180} max={180} defaultValue={0} />
        <NumberField aria-label="Opacity" start={<Blend />} unit="%" min={0} max={100} fill defaultValue={80} />
      </div>
      <SwatchGroup aria-label="Fill" defaultValue="sky">
        {FILLS.map((fill) => (
          <Swatch key={fill} value={fill} color={ACCENT_COLORS[fill]} aria-label={fill} />
        ))}
      </SwatchGroup>
    </div>
  )
}

export function Shape() {
  return (
    <Card>
      <CardHeader
        level={3}
        title="Rectangle"
        action={
          <ToggleGroup aria-label="Alignment" size="sm" defaultValue="left">
            {ALIGNMENTS.map(({ value, label, icon }) => (
              <ToggleGroupItem key={value} value={value} aria-label={label} icon={icon} />
            ))}
          </ToggleGroup>
        }
      />
      <ShapeFields />
    </Card>
  )
}

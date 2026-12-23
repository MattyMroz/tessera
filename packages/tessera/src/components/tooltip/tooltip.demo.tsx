import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { Tooltip } from '@mattymroz/tessera/tooltip'
import AlignLeft from 'lucide-react/icons/align-left'
import AlignRight from 'lucide-react/icons/align-right'
import Link from 'lucide-react/icons/link'
import TextAlignCenter from 'lucide-react/icons/text-align-center'
import Trash2 from 'lucide-react/icons/trash-2'
import Volume2 from 'lucide-react/icons/volume-2'
import X from 'lucide-react/icons/x'

export function Preview() {
  return (
    <Group>
      <Tooltip label="Delete" shortcut="Delete">
        <Button variant="soft" icon={<Trash2 />} label="Delete" />
      </Tooltip>
      <Tooltip label="Copy link" shortcut="Mod+Shift+C">
        <Button variant="soft" icon={<Link />} label="Copy link" />
      </Tooltip>
      <Tooltip label="Mute" shortcut="M">
        <Button variant="soft" icon={<Volume2 />} label="Mute" />
      </Tooltip>
      <Tooltip label="Close">
        <Button variant="soft" icon={<X />} label="Close" />
      </Tooltip>
    </Group>
  )
}

export function Names() {
  return (
    <ToggleGroup label="Align" defaultValue="left">
      <ToggleGroupItem value="left" icon={<AlignLeft />} label="Left" />
      <ToggleGroupItem value="center" icon={<TextAlignCenter />} label="In the middle of the line" />
      <ToggleGroupItem value="right" icon={<AlignRight />} label="Right" />
    </ToggleGroup>
  )
}

export function Sides() {
  return (
    <Group>
      <Tooltip label="Over it" side="top">
        <Button variant="soft">Top</Button>
      </Tooltip>
      <Tooltip label="After it" side="right">
        <Button variant="soft">Right</Button>
      </Tooltip>
      <Tooltip label="Under it">
        <Button variant="soft">Bottom</Button>
      </Tooltip>
      <Tooltip label="Before it" side="left">
        <Button variant="soft">Left</Button>
      </Tooltip>
    </Group>
  )
}

export function Extremes() {
  return (
    <Card title="Export">
      <Text>A tooltip says one thing. When it has more to say, it takes more lines.</Text>
      <Group>
        <Tooltip label="Every page is written as a picture with the translation in place, and the project keeps its layers">
          <Button variant="soft">Pictures</Button>
        </Tooltip>
        <Tooltip label="Off until a chapter is open">
          <Button variant="soft" disabled>
            Text
          </Button>
        </Tooltip>
      </Group>
    </Card>
  )
}

import { Button } from '@mattymroz/tessera/button'
import { Text } from '@mattymroz/tessera/text'
import { Tooltip, TooltipBar, type TooltipVariant } from '@mattymroz/tessera/tooltip'
import Eraser from 'lucide-react/icons/eraser'
import MessageSquare from 'lucide-react/icons/message-square'
import MousePointer2 from 'lucide-react/icons/mouse-pointer-2'
import Move from 'lucide-react/icons/move'
import RotateCw from 'lucide-react/icons/rotate-cw'
import Type from 'lucide-react/icons/type'
import Volume2 from 'lucide-react/icons/volume-2'
import ZoomIn from 'lucide-react/icons/zoom-in'
import { Group } from './group'

const TOOLS = [
  { label: 'Select', Icon: MousePointer2 },
  { label: 'Pan', Icon: Move },
  { label: 'Draw bubble', Icon: MessageSquare },
  { label: 'Erase text', Icon: Eraser },
  { label: 'Read aloud', Icon: Volume2 },
  { label: 'Zoom in', Icon: ZoomIn },
  { label: 'Rotate the page', Icon: RotateCw },
  { label: 'Add text', Icon: Type },
] as const

const SIDES = ['top', 'bottom', 'left', 'right'] as const

const GROUP = ['Undo', 'Redo', 'Copy', 'Paste the copied bubble'] as const
const COLUMN = [
  { label: 'Pages', content: 'Show pages' },
  { label: 'Layers', content: 'Show layers' },
  { label: 'History', content: 'Show history' },
  { label: 'Search', content: 'Search' },
  { label: 'Comments', content: 'Show all the comments' },
  { label: 'Export', content: 'Export as PDF' },
] as const

function Samples({ look }: { readonly look: TooltipVariant }) {
  return (
    <>
      <Group title="Text">
        <div className="flex flex-wrap items-center gap-group">
          <Tooltip variant={look} content="Saves the chapter">
            <Button variant="soft">Save</Button>
          </Tooltip>
        </div>
      </Group>
      <Group title="Sides">
        <div className="flex flex-wrap items-center gap-group">
          {SIDES.map((side) => (
            <Tooltip key={side} variant={look} content={side} side={side}>
              <Button variant="soft">{side}</Button>
            </Tooltip>
          ))}
        </div>
      </Group>
      <Group title="With a key">
        <div className="flex flex-wrap items-center gap-group">
          <Tooltip
            variant={look}
            content={
              <>
                <Text variant="label">Print</Text> <Text variant="kbd">Ctrl+P</Text>
              </>
            }
          >
            <Button variant="soft">Print</Button>
          </Tooltip>
        </div>
      </Group>
      <Group title="Next to each other">
        <div className="flex flex-wrap items-center gap-inset">
          {GROUP.map((label) => (
            <Tooltip key={label} variant={look} content={label}>
              <Button>{label.split(' ')[0]}</Button>
            </Tooltip>
          ))}
        </div>
      </Group>
      <Group title="Without an arrow">
        <div className="flex flex-wrap items-center gap-group">
          <Tooltip variant={look} content="No arrow" arrow={false}>
            <Button variant="soft">Plain</Button>
          </Tooltip>
        </div>
      </Group>
      <Group title="In a bar">
        <div data-recipe="surface" data-level="base" data-surface="" data-inset="inset" className="self-start">
          <TooltipBar variant={look}>
            {TOOLS.map((tool) => (
              <Tooltip key={tool.label} content={tool.label}>
                <Button aria-label={tool.label} icon={<tool.Icon />} />
              </Tooltip>
            ))}
          </TooltipBar>
        </div>
      </Group>
      <Group title="In a vertical bar">
        <div data-recipe="surface" data-level="base" data-surface="" data-inset="inset" className="self-start">
          <TooltipBar variant={look} orientation="vertical">
            {COLUMN.map((item) => (
              <Tooltip key={item.label} content={item.content}>
                <Button>{item.label}</Button>
              </Tooltip>
            ))}
          </TooltipBar>
        </div>
      </Group>
    </>
  )
}

export function TooltipSection() {
  return (
    <>
      <section aria-labelledby="tooltip-title" className="flex flex-col gap-group">
        <h2 id="tooltip-title">Tooltip</h2>
        <Samples look="capsule" />
      </section>
      <section aria-labelledby="tooltip-bubble-title" className="flex flex-col gap-group">
        <h2 id="tooltip-bubble-title">Tooltip bubble</h2>
        <Samples look="bubble" />
      </section>
    </>
  )
}

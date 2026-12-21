import { MenuItem, MenuSeparator } from '@mattymroz/tessera/menu'
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarItem, ToolbarMenu, ToolbarSeparator } from '@mattymroz/tessera/toolbar'
import EllipsisVertical from 'lucide-react/icons/ellipsis-vertical'
import MessageSquare from 'lucide-react/icons/message-square'
import MousePointer2 from 'lucide-react/icons/mouse-pointer-2'
import Redo2 from 'lucide-react/icons/redo-2'
import Ruler from 'lucide-react/icons/ruler'
import Type from 'lucide-react/icons/type'
import Undo2 from 'lucide-react/icons/undo-2'

const TOOLS = [
  { value: 'select', label: 'Select', shortcut: 'V', icon: <MousePointer2 /> },
  { value: 'comment', label: 'Comment', shortcut: 'C', icon: <MessageSquare /> },
  { value: 'text', label: 'Add text', shortcut: 'T', icon: <Type /> },
  { value: 'measure', label: 'Measure', shortcut: 'M', icon: <Ruler /> },
]

export function Canvas() {
  return (
    <div className="flex justify-center">
      <Toolbar aria-label="Canvas">
        <ToolbarGroup aria-label="Tool" defaultValue="select">
          {TOOLS.map((tool) => (
            <ToolbarItem key={tool.value} {...tool} />
          ))}
        </ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarButton label="Undo" shortcut="Ctrl+Z" icon={<Undo2 />} />
        <ToolbarButton label="Redo" shortcut="Ctrl+Y" icon={<Redo2 />} disabled />
        <ToolbarSeparator />
        <ToolbarMenu label="More" icon={<EllipsisVertical />}>
          <MenuItem>Rename</MenuItem>
          <MenuItem>Duplicate</MenuItem>
          <MenuSeparator />
          <MenuItem tone="danger">Delete</MenuItem>
        </ToolbarMenu>
      </Toolbar>
    </div>
  )
}

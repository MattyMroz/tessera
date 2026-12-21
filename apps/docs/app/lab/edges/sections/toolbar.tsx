'use client'

import { MenuItem } from '@mattymroz/tessera/menu'
import {
  Toolbar,
  TOOLBAR_VARIANTS,
  ToolbarButton,
  ToolbarGroup,
  ToolbarItem,
  ToolbarMenu,
  ToolbarSeparator,
  ToolbarToggle,
} from '@mattymroz/tessera/toolbar'
import MousePointer2 from 'lucide-react/icons/mouse-pointer-2'
import Plus from 'lucide-react/icons/plus'
import Type from 'lucide-react/icons/type'
import { Edge, LONG } from '../edge'

const TOOLS = Array.from({ length: 12 }, (_, index) => `Tool ${index + 1}`)
const FEW = TOOLS.slice(0, 3)

export function ToolbarEdge() {
  return (
    <Edge data-edge-component="toolbar" title="Toolbar">
      <Toolbar size="xs" aria-label="One tool">
        <ToolbarButton label="Add" icon={<Plus />} />
      </Toolbar>
      <Toolbar size="xs" aria-label="One character">
        <ToolbarButton label="A" />
        <ToolbarToggle label="B" defaultPressed />
      </Toolbar>
      {TOOLBAR_VARIANTS.map((variant) => (
        <Toolbar key={variant} variant={variant} aria-label={`Many tools, ${variant}`}>
          <ToolbarGroup aria-label={`Tool, ${variant}`} defaultValue="Tool 1">
            {TOOLS.map((tool) => (
              <ToolbarItem key={tool} value={tool} label={tool} icon={<MousePointer2 />} disabled={tool === 'Tool 2'} />
            ))}
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarMenu label="More" icon={<Plus />}>
            <MenuItem>{LONG}</MenuItem>
          </ToolbarMenu>
        </Toolbar>
      ))}
      <Toolbar size="xl" aria-label="A long name">
        <ToolbarToggle label={LONG} showLabel icon={<Type />} />
        <ToolbarButton label={LONG} icon={<Plus />} />
      </Toolbar>
      <Toolbar disabled aria-label="Nothing works">
        <ToolbarToggle label="Text" icon={<Type />} defaultPressed />
        <ToolbarButton label="Add" showLabel icon={<Plus />} />
      </Toolbar>
      {TOOLBAR_VARIANTS.map((variant) => (
        <Toolbar key={variant} orientation="vertical" variant={variant} aria-label={`Down the side, ${variant}`}>
          <ToolbarGroup aria-label={`Side tool, ${variant}`} defaultValue="Tool 3">
            {FEW.map((tool) => (
              <ToolbarItem key={tool} value={tool} label={tool} icon={<MousePointer2 />} />
            ))}
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarButton label="Add" icon={<Plus />} />
        </Toolbar>
      ))}
    </Edge>
  )
}

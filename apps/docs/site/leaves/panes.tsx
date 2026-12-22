import type { LeavesLabels, LeavesPanes, LeavesPlace, LeavesSide } from '@mattymroz/tessera/leaves'
import FileStack from 'lucide-react/icons/file-stack'
import FolderClosed from 'lucide-react/icons/folder-closed'
import History from 'lucide-react/icons/history'
import Layers from 'lucide-react/icons/layers'
import NotebookPen from 'lucide-react/icons/notebook-pen'
import SlidersHorizontal from 'lucide-react/icons/sliders-horizontal'
import Square from 'lucide-react/icons/square'
import { Canvas } from './canvas'
import { FilesPane, HistoryPane, LayersPane, NotesPane, PagesPane, PropertiesPane } from './side-panes'

// ── Panes ─────────────────────────────────────────────────────────────────────

export const PANES: LeavesPanes = {
  canvas: { title: 'Canvas', icon: <Square />, min: { width: 320, height: 240 }, children: <Canvas /> },
  pages: { title: 'Pages', icon: <FileStack />, min: { width: 176, height: 168 }, closable: true, children: <PagesPane /> },
  files: { title: 'Files', icon: <FolderClosed />, min: { width: 176, height: 120 }, closable: true, children: <FilesPane /> },
  layers: { title: 'Layers', icon: <Layers />, min: { width: 176, height: 120 }, closable: true, children: <LayersPane /> },
  properties: { title: 'Properties', icon: <SlidersHorizontal />, min: { width: 208, height: 160 }, closable: true, children: <PropertiesPane /> },
  notes: { title: 'Notes', icon: <NotebookPen />, min: { width: 192, height: 128 }, closable: true, dirty: true, children: <NotesPane /> },
  history: { title: 'History', icon: <History />, min: { width: 176, height: 120 }, closable: true, children: <HistoryPane /> },
}

// ── Labels ────────────────────────────────────────────────────────────────────

const SIDES: Readonly<Record<LeavesSide, string>> = { left: 'left of', right: 'right of', top: 'above', bottom: 'below' }

function where(place: LeavesPlace): string {
  if (place.kind === 'edge') return `is at the ${place.side} edge of the window`
  if (place.kind === 'into') return `is a tab beside ${place.near}`
  return place.kind === 'swap' ? `changed places with ${place.near}` : `is ${SIDES[place.side]} ${place.near}`
}

export const LABELS: LeavesLabels = {
  tabs: 'Panels',
  menu: 'Panel menu',
  moveLeft: 'Move left',
  moveRight: 'Move right',
  moveUp: 'Move up',
  moveDown: 'Move down',
  join: 'Add as a tab to',
  swap: 'Swap with',
  close: 'Close',
  asTab: 'Tab',
  asSwap: 'Swap',
  moved: (title, place) => `${title} ${where(place)}`,
  closed: (title) => `${title} is closed`,
}

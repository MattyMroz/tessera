import type { LeavesPane, LeavesPanes } from '@mattymroz/tessera/leaves'
import FileStack from 'lucide-react/icons/file-stack'
import FolderClosed from 'lucide-react/icons/folder-closed'
import History from 'lucide-react/icons/history'
import Layers from 'lucide-react/icons/layers'
import NotebookPen from 'lucide-react/icons/notebook-pen'
import SlidersHorizontal from 'lucide-react/icons/sliders-horizontal'
import Square from 'lucide-react/icons/square'
import { Canvas } from './canvas'
import { FilesPane, HistoryPane, LayersPane, NotesPane, PagesPane, PropertiesPane } from './side-panes'

const NOTES: LeavesPane = { title: 'Notes', icon: <NotebookPen />, min: { width: 192, height: 128 }, closable: true, children: <NotesPane /> }

export const PANES: LeavesPanes = {
  canvas: { title: 'Canvas', icon: <Square />, min: { width: 320, height: 240 }, children: <Canvas /> },
  pages: { title: 'Pages', icon: <FileStack />, min: { width: 176, height: 168 }, closable: true, children: <PagesPane /> },
  files: { title: 'Files', icon: <FolderClosed />, min: { width: 176, height: 120 }, closable: true, children: <FilesPane /> },
  layers: { title: 'Layers', icon: <Layers />, min: { width: 176, height: 120 }, closable: true, children: <LayersPane /> },
  properties: { title: 'Properties', icon: <SlidersHorizontal />, min: { width: 208, height: 160 }, closable: true, children: <PropertiesPane /> },
  notes: NOTES,
  history: { title: 'History', icon: <History />, min: { width: 176, height: 120 }, closable: true, children: <HistoryPane /> },
}

export const PANES_WITH_A_CHANGE: LeavesPanes = { ...PANES, notes: { ...NOTES, dirty: true } }

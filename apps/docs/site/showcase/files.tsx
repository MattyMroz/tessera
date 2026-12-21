import { Card } from '@mattymroz/tessera/card'
import { Tree } from '@mattymroz/tessera/tree'
import FileText from 'lucide-react/icons/file-text'
import Folder from 'lucide-react/icons/folder'
import FolderOpen from 'lucide-react/icons/folder-open'
import Image from 'lucide-react/icons/image'

const FILES = [
  {
    id: 'pages',
    label: 'Pages',
    trail: 24,
    icon: <Folder />,
    openIcon: <FolderOpen />,
    children: [
      { id: 'cover', label: 'Cover', icon: <Image /> },
      { id: 'page-1', label: 'Page 1', icon: <Image /> },
      { id: 'page-2', label: 'Page 2', icon: <Image /> },
    ],
  },
  {
    id: 'scripts',
    label: 'Scripts',
    trail: 2,
    icon: <Folder />,
    openIcon: <FolderOpen />,
    children: [
      { id: 'japanese', label: 'Japanese', icon: <FileText /> },
      { id: 'polish', label: 'Polish', icon: <FileText /> },
    ],
  },
]

export function Files() {
  return (
    <Card>
      <Tree aria-label="Files of the chapter" nodes={FILES} defaultExpanded={['pages']} defaultSelected="page-1" />
    </Card>
  )
}

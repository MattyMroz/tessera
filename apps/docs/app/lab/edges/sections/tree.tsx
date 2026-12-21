import { Badge } from '@mattymroz/tessera/badge'
import { Tree, type TreeNode } from '@mattymroz/tessera/tree'
import Folder from 'lucide-react/icons/folder'
import { Edge, LONG } from '../edge'

const DEPTH = 9
const LEVELS = Array.from({ length: DEPTH }, (_, index) => `level-${index + 1}`)
const DEEP = LEVELS.reduceRight<TreeNode[]>((children, id, index) => [{ id, label: `Level ${index + 1}`, trail: index + 1, icon: <Folder />, children }], [
  { id: 'deepest', label: LONG, trail: 1234567 },
])
const PLAIN: readonly TreeNode[] = [
  { id: 'open', label: 'A', children: [{ id: 'one', label: 'B', trail: 1 }] },
  { id: 'closed', label: LONG, trail: <Badge numeric size="xs">128</Badge>, children: [{ id: 'two', label: 'C' }] },
  { id: 'disabled', label: LONG, disabled: true },
]
const LEAF: readonly TreeNode[] = [{ id: 'leaf', label: 'A' }]
const NOTHING: readonly TreeNode[] = []

export function TreeEdge() {
  return (
    <Edge data-edge-component="tree" title="Tree">
      <div className="w-full">
        <Tree aria-label="Nine levels" nodes={DEEP} defaultExpanded={LEVELS} defaultSelected="deepest" />
      </div>
      <div className="w-full">
        <Tree size="xs" chevron aria-label="Extra small" nodes={PLAIN} defaultExpanded={['open']} defaultSelected="closed" />
      </div>
      <div className="w-full">
        <Tree size="xl" chevron lines="straight" aria-label="Extra large" nodes={PLAIN} defaultExpanded={['open']} defaultSelected="one" />
      </div>
      <div className="w-full">
        <Tree lines="none" aria-label="One row" nodes={LEAF} />
      </div>
      <div className="w-full">
        <Tree aria-label="No rows" nodes={NOTHING} />
      </div>
    </Edge>
  )
}

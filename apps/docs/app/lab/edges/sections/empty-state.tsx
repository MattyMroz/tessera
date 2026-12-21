import { Button } from '@mattymroz/tessera/button'
import { EmptyState } from '@mattymroz/tessera/empty-state'
import Inbox from 'lucide-react/icons/inbox'
import { Edge, LONG } from '../edge'

export function EmptyStateEdge() {
  return (
    <Edge data-edge-component="empty-state" title="Empty state">
      <EmptyState level={3} title="A" />
      <div className="w-full">
        <EmptyState
          level={3}
          icon={<Inbox />}
          title={LONG}
          description={LONG}
          actions={
            <>
              <Button variant="solid">{LONG}</Button>
              <Button variant="soft">Import a folder</Button>
              <Button>Cancel</Button>
            </>
          }
        />
      </div>
      <div className="w-full">
        <EmptyState
          level={3}
          variant="plain"
          icon={<Inbox />}
          title="Nothing here"
          actions={
            <Button variant="soft" disabled>
              Try again
            </Button>
          }
        />
      </div>
    </Edge>
  )
}

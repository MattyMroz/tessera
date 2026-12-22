import { ActionButton } from '@mattymroz/tessera/action-button'
import { Button } from '@mattymroz/tessera/button'
import { ButtonGroup } from '@mattymroz/tessera/button-group'
import { Input } from '@mattymroz/tessera/input'
import Copy from 'lucide-react/icons/copy'
import Ellipsis from 'lucide-react/icons/ellipsis'
import { Edge, LONG } from '../edge'

const STATES = ['idle', 'working', 'done', 'failed'] as const
const LABELS = { workingLabel: 'Saving', doneLabel: 'Saved', failedLabel: 'Try again' }

export function ActionButtonEdge() {
  return (
    <Edge data-edge-component="action-button" title="Action button">
      {STATES.map((state) => (
        <ActionButton key={state} variant="soft" state={state} icon={<Copy />} {...LABELS}>
          {LONG}
        </ActionButton>
      ))}
      <ActionButton variant="solid" state="working" clock stopLabel="Stop" workingLabel={LONG} doneLabel="Saved" failedLabel="Try again">
        A
      </ActionButton>
      <ActionButton variant="soft" workingLabel="A" doneLabel="A" failedLabel="A">
        A
      </ActionButton>
      <ActionButton variant="soft" tone="danger" hold {...LABELS}>
        {LONG}
      </ActionButton>
      <ActionButton variant="soft" disabled {...LABELS}>
        Disabled
      </ActionButton>
      <ActionButton size="xs" variant="outline" state="done" {...LABELS}>
        Smallest
      </ActionButton>
      <ActionButton size="xl" variant="outline" state="working" {...LABELS}>
        Largest
      </ActionButton>
      <ActionButton variant="soft" state="failed" icon={<Copy />} aria-label="Copy" {...LABELS} />
      <ButtonGroup aria-label="Deploy">
        <ActionButton variant="solid" {...LABELS}>
          Deploy
        </ActionButton>
        <Button variant="solid" icon={<Ellipsis />} aria-label="More ways to deploy" />
      </ButtonGroup>
      <div dir="rtl" className="w-full">
        <ActionButton variant="soft" state="working" clock icon={<Copy />} {...LABELS}>
          {LONG}
        </ActionButton>
      </div>
      <div className="flex w-full gap-group">
        <div className="grid flex-1">
          <Input aria-label="Beside the button" defaultValue={LONG} />
        </div>
        <ActionButton variant="solid" {...LABELS}>
          Save
        </ActionButton>
      </div>
    </Edge>
  )
}

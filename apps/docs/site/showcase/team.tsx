import { Avatar } from '@mattymroz/tessera/avatar'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Text } from '@mattymroz/tessera/text'

const TEAM = [
  { name: 'Ada Lovelace', role: 'Translator', work: '8 pages left', initials: 'AL', status: { tone: 'success', label: 'Online' } },
  { name: 'Alan Turing', role: 'Letterer', work: '14 pages left', initials: 'AT', status: { tone: 'danger', label: 'Busy' } },
  { name: 'Grace Hopper', role: 'Proofreader', work: 'Done', initials: 'GH', status: { tone: 'neutral', label: 'Offline' } },
] as const

export function Team() {
  return (
    <Card>
      <CardHeader level={2} title="Chapter 12" />
      <ul className="flex flex-col gap-group">
        {TEAM.map(({ name, role, work, initials, status }) => (
          <li key={name} className="flex items-center gap-group">
            <Avatar size="xl" alt="" status={status}>
              {initials}
            </Avatar>
            <div className="flex min-w-0 flex-1 flex-col">
              <Text variant="label">{name}</Text>
              <Text variant="description">{role}</Text>
            </div>
            <Text variant="description">{work}</Text>
          </li>
        ))}
      </ul>
    </Card>
  )
}

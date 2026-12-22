import { Avatar } from '@mattymroz/tessera/avatar'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Combobox, ComboboxContent, ComboboxInput } from '@mattymroz/tessera/combobox'
import { Separator } from '@mattymroz/tessera/separator'
import { Text } from '@mattymroz/tessera/text'
import UserPlus from 'lucide-react/icons/user-plus'

const PEOPLE = [
  { value: 'edsger', label: 'Edsger Dijkstra' },
  { value: 'barbara', label: 'Barbara Liskov' },
  { value: 'donald', label: 'Donald Knuth' },
  { value: 'margaret', label: 'Margaret Hamilton' },
]

const TEAM = [
  { name: 'Ada Lovelace', role: 'Translator, online', work: '8 pages left', initials: 'AL', status: { tone: 'success', label: 'Online' } },
  { name: 'Alan Turing', role: 'Letterer, busy', work: '14 pages left', initials: 'AT', status: { tone: 'danger', label: 'Busy' } },
  { name: 'Grace Hopper', role: 'Proofreader, away', work: 'Done', initials: 'GH', status: { tone: 'neutral', label: 'Away' } },
] as const

export function Team() {
  return (
    <Card>
      <CardHeader level={3} title="Team" />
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
      <Separator>Someone missing?</Separator>
      <Combobox options={PEOPLE}>
        <ComboboxInput aria-label="Add a person" placeholder="Add a person" start={<UserPlus />} clearLabel="Clear the name" />
        <ComboboxContent empty="Nobody by that name" />
      </Combobox>
    </Card>
  )
}

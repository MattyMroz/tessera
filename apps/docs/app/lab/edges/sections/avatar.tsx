import { Avatar, AvatarGroup } from '@mattymroz/tessera/avatar'
import User from 'lucide-react/icons/user'
import { Edge, LONG } from '../edge'

const BUSY = { tone: 'danger', label: 'Busy' } as const
const BROKEN_PHOTO = 'data:,'
const PEOPLE = Array.from({ length: 20 }, (_, index) => index + 1)

export function AvatarEdge() {
  return (
    <Edge data-edge-component="avatar" title="Avatar">
      <Avatar size="xs" alt="One character" status={BUSY}>
        A
      </Avatar>
      <Avatar size="xl" alt="The widest initials" status={BUSY}>
        MW
      </Avatar>
      <Avatar size="xl" shape="square" alt="A name instead of initials">
        {LONG}
      </Avatar>
      <Avatar alt="A photo that does not load" src={BROKEN_PHOTO} icon={<User />} />
      <AvatarGroup aria-label="Twenty people">
        {PEOPLE.map((person) => (
          <Avatar key={person} alt={`Person ${person}`}>
            {person}
          </Avatar>
        ))}
      </AvatarGroup>
    </Edge>
  )
}

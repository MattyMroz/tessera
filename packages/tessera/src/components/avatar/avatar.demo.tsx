import { Avatar, AvatarGroup } from '@mattymroz/tessera/avatar'
import { Group } from '@mattymroz/tessera/group'
import Users from 'lucide-react/icons/users'

const PORTRAIT =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' fill='%23c9b8a6'/%3E%3Ccircle cx='24' cy='19' r='9' fill='%23593f2b'/%3E%3Cpath d='M6 48c2-12 10-17 18-17s16 5 18 17z' fill='%232f4858'/%3E%3C/svg%3E"

export function Preview() {
  return (
    <Group>
      <Avatar label="Ada Lovelace" src={PORTRAIT} status={{ tone: 'success', label: 'online' }} />
      <Avatar label="Alan Turing" status={{ tone: 'warning', label: 'away' }} />
      <Avatar label="Grace Hopper" />
      <Avatar label="Translators" icon={<Users />} />
      <AvatarGroup label="Readers" more={3}>
        <Avatar label="Ada Lovelace" src={PORTRAIT} />
        <Avatar label="Alan Turing" />
        <Avatar label="Grace Hopper" />
      </AvatarGroup>
    </Group>
  )
}

export function InRow() {
  return <Avatar label="Ada Lovelace" />
}

export function Extremes() {
  return (
    <Group>
      <Avatar label="Ada Lovelace" size="xs" />
      <Avatar label="Ada Lovelace" size="sm" />
      <Avatar label="Ada Lovelace" size="lg" src={PORTRAIT} status={{ tone: 'danger', label: 'busy' }} />
      <Avatar label="Ada Lovelace" size="xl" status={{ tone: 'info', label: 'reading' }} />
      <Avatar label="A picture that never comes" src="data:image/png;base64,none" />
      <Avatar label="ilya ivanov" />
      <AvatarGroup label="Everybody" more={120}>
        <Avatar label="Alan Turing" />
      </AvatarGroup>
      <AvatarGroup label="Both of them" more={0}>
        <Avatar label="Ada Lovelace" />
        <Avatar label="Alan Turing" />
      </AvatarGroup>
    </Group>
  )
}

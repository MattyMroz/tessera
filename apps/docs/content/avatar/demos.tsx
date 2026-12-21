'use client'

import { Avatar, AvatarGroup } from '@mattymroz/tessera/avatar'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@mattymroz/tessera/menu'
import { Text } from '@mattymroz/tessera/text'
import Bot from 'lucide-react/icons/bot'
import ChevronDown from 'lucide-react/icons/chevron-down'
import User from 'lucide-react/icons/user'
import UserPlus from 'lucide-react/icons/user-plus'
import { useState } from 'react'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const ADA =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath fill='%23d4d4da' d='M0 0h40v40H0z'/%3E%3Cpath fill='%23232327' d='M9 20c0-18 22-18 22 0v14H9z'/%3E%3Cpath fill='%2386868f' d='M4 40c0-16 32-16 32 0z'/%3E%3Cpath fill='%23f6f6f8' d='M13 18c0-9 14-9 14 0s-4 11-7 11-7-2-7-11z'/%3E%3Cpath fill='%23232327' d='M12 18c0-11 16-11 16 0-4 0-7-2-9-5-1 3-3 5-7 5z'/%3E%3C/svg%3E"

const ALAN =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath fill='%23a6a6af' d='M0 0h40v40H0z'/%3E%3Cpath fill='%233c3c43' d='M4 40c0-16 32-16 32 0z'/%3E%3Cpath fill='%23ececf0' d='M13 18c0-9 14-9 14 0s-3 12-7 12-7-3-7-12z'/%3E%3Cpath fill='%23131316' d='M12 18c-1-13 17-13 16 0l-2-5c-4 0-8 0-12-1z'/%3E%3C/svg%3E"

const TEAM = [
  { name: 'Ada Lovelace', role: 'Translator', work: '8 pages left', src: ADA, initials: 'AL', status: { tone: 'success', label: 'Online' } },
  { name: 'Alan Turing', role: 'Letterer', work: '14 pages left', src: ALAN, initials: 'AT', status: { tone: 'danger', label: 'Busy' } },
  { name: 'Grace Hopper', role: 'Proofreader', work: 'Done', src: undefined, initials: 'GH', status: { tone: 'neutral', label: 'Offline' } },
] as const

export function Preview() {
  return (
    <div className="w-full max-w-80">
      <Card>
        <CardHeader
          title="Chapter 12"
          level={2}
          action={
            <AvatarGroup aria-label="Everyone on this chapter">
              <Avatar alt="Ada Lovelace" src={ADA} />
              <Avatar alt="Alan Turing" src={ALAN} />
              <Avatar alt="Grace Hopper">GH</Avatar>
              <Avatar alt="3 more people">+3</Avatar>
            </AvatarGroup>
          }
        />
        <ul className="flex flex-col gap-group">
          {TEAM.map(({ name, role, work, src, initials, status }) => (
            <li key={name} className="flex items-center gap-group">
              <Avatar size="xl" alt="" src={src} status={status}>
                {initials}
              </Avatar>
              <div className="flex flex-1 flex-col">
                <Text variant="label">{name}</Text>
                <Text variant="description">{role}</Text>
              </div>
              <Text variant="description">{work}</Text>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

export function Circle() {
  return (
    <>
      <Avatar size="xl" alt="Ada Lovelace" src={ADA} />
      <Avatar size="xl" alt="Grace Hopper">
        GH
      </Avatar>
      <Avatar size="xl" alt="Guest" icon={<User />} />
    </>
  )
}

export function Square() {
  return (
    <>
      <Avatar size="xl" shape="square" alt="Ada Lovelace" src={ADA} />
      <Avatar size="xl" shape="square" alt="Grace Hopper">
        GH
      </Avatar>
      <Avatar size="xl" shape="square" alt="Assistant" icon={<Bot />} />
    </>
  )
}

export function Group() {
  return (
    <div className="flex items-center gap-group">
      <AvatarGroup aria-label="People reading this page">
        <Avatar alt="Ada Lovelace" src={ADA} />
        <Avatar alt="Alan Turing" src={ALAN} />
        <Avatar alt="Grace Hopper">GH</Avatar>
        <Avatar alt="3 more people">+3</Avatar>
      </AvatarGroup>
      <Text variant="description">Ada, Alan and 4 others are here</Text>
    </div>
  )
}

export function InMenu() {
  const [chosen, setChosen] = useState<(typeof TEAM)[number]>(TEAM[0])
  return (
    <Menu>
      <MenuTrigger variant="soft" icon={<Avatar size="xs" alt="" src={chosen.src} icon={<User />} />} iconEnd={<ChevronDown />}>
        {chosen.name}
      </MenuTrigger>
      <MenuContent>
        {TEAM.map((person) => (
          <MenuItem
            key={person.name}
            icon={<Avatar size="xs" alt="" src={person.src} icon={<User />} />}
            trail={person.role}
            onClick={() => setChosen(person)}
          >
            {person.name}
          </MenuItem>
        ))}
        <MenuSeparator />
        <MenuItem icon={<UserPlus />}>Invite someone</MenuItem>
      </MenuContent>
    </Menu>
  )
}

export function Sizes() {
  return SIZES.map((size) => (
    <div key={size} className="flex flex-col items-center gap-group">
      <Avatar size={size} alt="Ada Lovelace" src={ADA} status={{ tone: 'success', label: 'Online' }} />
      <Avatar size={size} alt="Ada Lovelace">
        A
      </Avatar>
    </div>
  ))
}

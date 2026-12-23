'use client'

import { Avatar as BaseAvatar } from '@base-ui/react/avatar'
import { createContext, useContext, type ReactNode } from 'react'
import { MOST_COUNTED, writeCount } from '../../behavior/count'
import { BARE, isFilled, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Mark, type MarkProps } from '../../blocks/mark/mark'
import { Media, type MediaProps } from '../../blocks/media/media'
import { readInitials } from './initials'

export type AvatarStatus = { readonly tone: NonNullable<MarkProps['tone']>; readonly label: string }

type AvatarOwn = {
  readonly label: string
  readonly src?: string | undefined
  readonly icon?: ReactNode
  readonly size?: MediaProps['size']
  readonly status?: AvatarStatus | undefined
  readonly children?: undefined
}

export type AvatarProps = NativeProps<'span', AvatarOwn>

type AvatarGroupOwn = {
  readonly label: string
  readonly size?: Exclude<MediaProps['size'], 'xs'>
  readonly more?: number | undefined
  readonly children: ReactNode
}

export type AvatarGroupProps = NativeProps<'div', AvatarGroupOwn>

const PileContext = createContext(false)

export function Avatar({ label, src, icon, size, status, ...rest }: AvatarProps) {
  const isPiled = useContext(PileContext)
  return (
    <BaseAvatar.Root
      role="img"
      aria-label={status ? `${label} ${status.label}` : label}
      {...rest}
      {...BARE}
      render={
        <Media
          shape="circle"
          size={size}
          pile={isPiled}
          cut={status !== undefined}
          photo={src !== undefined && <BaseAvatar.Image src={src} alt="" keepMounted />}
          fallback={<BaseAvatar.Fallback>{isFilled(icon) ? <Mark look="icon">{icon}</Mark> : readInitials(label)}</BaseAvatar.Fallback>}
          over={status && <Mark look="dot" height="dot" tone={status.tone} />}
        />
      }
    />
  )
}

export function AvatarGroup({ label, size, more, children, ...rest }: AvatarGroupProps) {
  return (
    <Group role="group" aria-label={label} {...rest} {...BARE} gap="seam" size={size}>
      <PileContext value>
        {children}
        {more !== undefined && more > 0 && <Media shape="circle" pile fallback={more > MOST_COUNTED ? writeCount(more) : `+${more}`} />}
      </PileContext>
    </Group>
  )
}

'use client'

import { Button as BaseButton } from '@base-ui/react/button'
import type { HTMLAttributes, ReactNode } from 'react'
import { refuseClick, useBusySign, type BusyTimes } from '../../behavior/busy'
import { useShortcut } from '../../behavior/hotkey/use-shortcut'
import { useLinkTag } from '../../behavior/link-scope'
import { useOff } from '../../behavior/off-scope'
import { readPillar } from '../../behavior/pillar'
import { Box } from '../../blocks/box/box'
import { PRESSED } from '../../blocks/cell/cell'
import { BARE, type NativeProps } from '../../blocks/cell/native'

export const BUTTON_VARIANTS = ['solid', 'soft', 'raised', 'ghost'] as const

type Look =
  | { readonly variant?: (typeof BUTTON_VARIANTS)[number] | undefined; readonly tone?: undefined }
  | { readonly variant: 'soft' | 'ghost'; readonly tone?: 'danger' | undefined }

type Content =
  | { readonly children: ReactNode; readonly icon?: ReactNode; readonly iconEnd?: ReactNode; readonly hug?: boolean | undefined; readonly label?: string | undefined }
  | { readonly children?: undefined; readonly icon: ReactNode; readonly iconEnd?: undefined; readonly hug?: undefined; readonly label: string }

type Shared = Look & Content & { readonly busy?: boolean | undefined; readonly shortcut?: string | undefined }

type ActionProps = NativeProps<'button', { readonly href?: undefined }>

type LinkProps = NativeProps<'a', { readonly href: string; readonly disabled?: undefined }>

type EitherProps = Pick<HTMLAttributes<HTMLElement>, 'id'> & { readonly href: string | undefined; readonly disabled?: undefined; readonly ref?: undefined }

export type ButtonProps = Shared & (ActionProps | LinkProps | EitherProps)

function readBusyTimes(): BusyTimes {
  const root = document.documentElement
  return { wait: readPillar(root, '--ts-motion-busy-wait'), stay: readPillar(root, '--ts-motion-busy-stay') }
}

export function Button({ variant, tone, icon, iconEnd, hug, label, busy, shortcut, children, ...rest }: ButtonProps) {
  const link = useLinkTag()
  const isOff = useOff(rest.disabled)
  const hasSign = useBusySign(busy === true, readBusyTimes)
  const isWaiting = busy === true || hasSign
  const marks = { ...useShortcut(shortcut, rest.id), ...(label !== undefined && { 'aria-label': label }), 'aria-busy': isWaiting ? true : undefined }
  const look = { ...marks, ...PRESSED, look: variant ?? 'solid', tone, icon, iconEnd, hug, busy: hasSign }
  if (rest.href !== undefined) {
    return (
      <Box as={link} {...rest} {...BARE} {...look} {...(isWaiting && { onClickCapture: refuseClick })}>
        {children}
      </Box>
    )
  }
  return (
    <BaseButton {...rest} {...BARE} disabled={isOff || isWaiting} focusableWhenDisabled={isWaiting && !isOff} render={<Box as="button" {...look} />}>
      {children}
    </BaseButton>
  )
}

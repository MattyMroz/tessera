'use client'

import { Button as BaseButton } from '@base-ui/react/button'
import type { ReactNode } from 'react'
import { refuseClick, useBusySign, type BusyTimes } from '../../behavior/busy'
import { useLinkTag } from '../../behavior/link-scope'
import { readPillar } from '../../behavior/pillar'
import { Box } from '../../blocks/box/box'
import { BARE, type NativeProps } from '../../blocks/cell/native'

export const BUTTON_VARIANTS = ['solid', 'soft', 'raised', 'ghost'] as const

type Look =
  | { readonly variant?: (typeof BUTTON_VARIANTS)[number] | undefined; readonly tone?: undefined }
  | { readonly variant: 'soft' | 'ghost'; readonly tone?: 'danger' | undefined }

type Content =
  | { readonly children: ReactNode; readonly icon?: ReactNode; readonly iconEnd?: ReactNode; readonly hug?: boolean | undefined; readonly label?: string | undefined }
  | { readonly children?: undefined; readonly icon: ReactNode; readonly iconEnd?: undefined; readonly hug?: undefined; readonly label: string }

type Shared = Look & Content & { readonly busy?: boolean | undefined }

type ActionProps = NativeProps<'button', { readonly href?: undefined }>

type LinkProps = NativeProps<'a', { readonly href: string; readonly disabled?: undefined }>

type EitherProps = { readonly href: string | undefined; readonly disabled?: undefined; readonly ref?: undefined }

export type ButtonProps = Shared & (ActionProps | LinkProps | EitherProps)

function readBusyTimes(): BusyTimes {
  const root = document.documentElement
  return { wait: readPillar(root, '--ts-motion-busy-wait'), stay: readPillar(root, '--ts-motion-busy-stay') }
}

export function Button({ variant, tone, icon, iconEnd, hug, label, busy, children, ...rest }: ButtonProps) {
  const link = useLinkTag()
  const hasSign = useBusySign(busy === true, readBusyTimes)
  const isWaiting = busy === true || hasSign
  const state = { 'aria-label': label, 'aria-busy': isWaiting ? true : undefined, 'data-press': '' }
  const look = { ...state, look: variant ?? 'solid', tone, icon, iconEnd, hug, busy: hasSign }
  if (rest.href !== undefined) {
    return (
      <Box as={link} {...look} {...rest} {...BARE} {...(isWaiting && { onClickCapture: refuseClick })}>
        {children}
      </Box>
    )
  }
  const { disabled, ...native } = rest
  return (
    <BaseButton {...native} {...BARE} disabled={disabled === true || isWaiting} focusableWhenDisabled={isWaiting} render={<Box as="button" {...look} />}>
      {children}
    </BaseButton>
  )
}

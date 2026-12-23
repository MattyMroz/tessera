'use client'

import { Button as BaseButton } from '@base-ui/react/button'
import type { ReactNode } from 'react'
import { Box } from '../../blocks/box/box'
import { BARE, type NativeProps } from '../../blocks/cell/native'

export const BUTTON_VARIANTS = ['solid', 'soft', 'raised', 'ghost'] as const

type Look =
  | { readonly variant?: (typeof BUTTON_VARIANTS)[number] | undefined; readonly tone?: undefined }
  | { readonly variant: 'soft' | 'ghost'; readonly tone: 'danger' }

type Content =
  | { readonly children: ReactNode; readonly icon?: ReactNode; readonly iconEnd?: ReactNode; readonly hug?: boolean | undefined; readonly label?: string | undefined }
  | { readonly children?: undefined; readonly icon: ReactNode; readonly iconEnd?: undefined; readonly hug?: undefined; readonly label: string }

type Shared = Look & Content & { readonly busy?: boolean | undefined }

type ActionProps = NativeProps<'button', { readonly href?: undefined }>

type LinkProps = NativeProps<'a', { readonly href: string; readonly disabled?: undefined }>

export type ButtonProps = Shared & (ActionProps | LinkProps)

export function Button({ variant, tone, icon, iconEnd, hug, label, busy, children, ...rest }: ButtonProps) {
  const look = { look: variant ?? 'solid', tone, icon, iconEnd, hug, busy, 'aria-label': label, 'data-press': '' }
  if (rest.href !== undefined) {
    return (
      <Box as="a" {...look} {...rest} {...BARE}>
        {children}
      </Box>
    )
  }
  const { disabled, ...native } = rest
  return (
    <BaseButton
      {...native}
      {...BARE}
      disabled={disabled === true || busy === true}
      focusableWhenDisabled={busy === true}
      aria-busy={busy === true ? true : undefined}
      render={<Box as="button" {...look} />}
    >
      {children}
    </BaseButton>
  )
}

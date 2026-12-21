'use client'

import { Avatar as BaseAvatar } from '@base-ui/react/avatar'
import type { ComponentProps, ReactNode } from 'react'
import type { Tone } from '../../parts/tone'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'

// ── Types ─────────────────────────────────────────────────────────────────────

export const AVATAR_SHAPES = ['circle', 'square'] as const

export type AvatarShape = (typeof AVATAR_SHAPES)[number]

export type AvatarStatus = { readonly tone: Tone; readonly label: string }

export type AvatarProps = Unstyled<BaseAvatar.Root.Props, 'children' | 'role' | 'aria-label' | 'aria-hidden'> & {
  readonly alt: string
  readonly src?: string | undefined
  readonly icon?: ReactNode
  readonly shape?: AvatarShape
  readonly status?: AvatarStatus
  readonly size?: Choices['size']
  readonly children?: ReactNode
}

export type AvatarGroupProps = Unstyled<ComponentProps<'div'>, 'role' | 'aria-label'> & {
  readonly 'aria-label': string
  readonly size?: Choices['size']
}

// ── Avatars ───────────────────────────────────────────────────────────────────

const PAUSE = ', '

function nameOf(alt: string, status: AvatarStatus | undefined) {
  const name = [alt, status?.label].filter(Boolean).join(PAUSE)
  return name === '' ? ({ 'aria-hidden': true } as const) : ({ role: 'img', 'aria-label': name } as const)
}

export function Avatar({ alt, src, icon, shape, status, size, children, ...props }: AvatarProps) {
  return (
    <BaseAvatar.Root {...props} {...nameOf(alt, status)} data-component="avatar" data-recipe="avatar" data-variant={shape ?? 'circle'} data-size={size}>
      <span data-slot="face" data-status={status === undefined ? undefined : ''}>
        <BaseAvatar.Fallback data-slot={icon == null ? 'label' : 'icon'}>{icon ?? children}</BaseAvatar.Fallback>
        {src !== undefined && <BaseAvatar.Image key={src} src={src} alt="" keepMounted data-slot="photo" />}
      </span>
      {status !== undefined && <span data-slot="status" data-tone={status.tone} />}
    </BaseAvatar.Root>
  )
}

export function AvatarGroup({ size, ...props }: AvatarGroupProps) {
  return <div {...props} role="group" data-component="avatar" data-recipe="avatar" data-variant="group" data-size={size} />
}
